from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.api import deps
from app.core.database import get_db
from app.models.user import User
from app.models.lead import Lead
from app.models.activity import Activity
from app.models.ai_analysis import AIAnalysis
from app.services.sheets_service import sheets_service
from app.services.gemini_service import gemini_service

router = APIRouter()

@router.post("/sync")
def sync_google_sheets(
    db: Session = Depends(get_db),
    current_user: User = Depends(deps.get_current_user)
):
    """
    Manually triggers 2-way Google Sheets sync.
    1. Import new rows from Google Sheets.
    2. Export existing local database leads to Google Sheets.
    """
    try:
        # Step 1: Import new leads from Google Sheet
        sheet_leads = sheets_service.import_leads_from_sheet()
        imported_count = 0
        
        for sl in sheet_leads:
            # Check if lead already exists in DB by email or phone
            existing_lead = db.query(Lead).filter(
                (Lead.email == sl["email"]) | (Lead.phone == sl["phone"])
            ).first()
            
            if not existing_lead:
                # Create lead
                new_lead = Lead(
                    name=sl["name"],
                    phone=sl["phone"],
                    email=sl["email"],
                    source="Google Form",
                    status="New",
                    priority="Medium",
                    interest=sl.get("interest"),
                    requirement=sl.get("requirement"),
                    assigned_to_id=current_user.id  # Assign to the syncing user
                )
                db.add(new_lead)
                db.commit()
                db.refresh(new_lead)
                
                # Perform AI Lead Scoring
                ai_result = gemini_service.score_lead(
                    name=new_lead.name,
                    requirement=new_lead.requirement or "",
                    interest=new_lead.interest or ""
                )
                
                ai_analysis = AIAnalysis(
                    lead_id=new_lead.id,
                    score=ai_result["score"],
                    sentiment="Neutral",
                    summary=f"Google Sheets Import: {ai_result['reason']}",
                    recommendations="Review sheet message and contact prospect."
                )
                db.add(ai_analysis)
                
                # Update priority
                new_lead.priority = ai_result["priority"]
                db.add(new_lead)
                
                # Log activity
                activity = Activity(
                    lead_id=new_lead.id,
                    action="Lead imported from Google Sheets (Sync)"
                )
                db.add(activity)
                db.commit()
                imported_count += 1

        # Step 2: Export all current CRM leads to Google Sheets
        all_leads = db.query(Lead).all()
        exported_count = 0
        for lead in all_leads:
            score = lead.ai_analysis.score if lead.ai_analysis else 0
            success = sheets_service.sync_lead_to_sheet(
                lead_id=lead.id,
                lead_data={
                    "name": lead.name,
                    "phone": lead.phone,
                    "email": lead.email,
                    "interest": lead.interest,
                    "requirement": lead.requirement,
                    "status": lead.status,
                    "score": score,
                    "priority": lead.priority
                }
            )
            if success:
                exported_count += 1

        return {
            "success": True,
            "imported_leads": imported_count,
            "exported_leads": exported_count,
            "mode": "Simulation" if sheets_service.simulation else "Production"
        }
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Sync process failed: {str(e)}"
        )
