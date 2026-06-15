from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.api import deps
from app.core.database import get_db
from app.models.user import User
from app.models.lead import Lead
from app.models.activity import Activity
from app.models.notification import Notification
from app.models.ai_analysis import AIAnalysis
from app.schemas.lead import LeadCreate, LeadUpdate, LeadOut
from app.services.gemini_service import gemini_service
from app.services.sheets_service import sheets_service
from app.services.email_service import email_service

router = APIRouter()

@router.get("/", response_model=List[LeadOut])
def read_leads(
    db: Session = Depends(get_db),
    current_user: User = Depends(deps.get_current_user)
):
    """
    Retrieve leads. Admins see all leads; Executives see only assigned leads.
    """
    if current_user.role == "Admin":
        return db.query(Lead).order_by(Lead.created_at.desc()).all()
    else:
        return db.query(Lead).filter(Lead.assigned_to_id == current_user.id).order_by(Lead.created_at.desc()).all()

@router.get("/{lead_id}", response_model=LeadOut)
def read_lead(
    lead_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(deps.get_current_user)
):
    """
    Get lead details. Enforces access control.
    """
    lead = db.query(Lead).filter(Lead.id == lead_id).first()
    if not lead:
        raise HTTPException(status_code=404, detail="Lead not found")
        
    if current_user.role != "Admin" and lead.assigned_to_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to access this lead."
        )
    return lead

@router.post("/", response_model=LeadOut, status_code=status.HTTP_201_CREATED)
def create_lead(
    lead_in: LeadCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(deps.get_current_user)
):
    """
    Manually create a new lead, trigger AI evaluation, and sync to Google Sheets.
    """
    # Create the lead
    lead = Lead(
        name=lead_in.name,
        phone=lead_in.phone,
        email=lead_in.email,
        source=lead_in.source,
        status=lead_in.status or "New",
        priority=lead_in.priority or "Medium",
        interest=lead_in.interest,
        notes=lead_in.notes,
        budget=lead_in.budget,
        requirement=lead_in.requirement,
        assigned_to_id=current_user.id  # Assign to creator by default
    )
    db.add(lead)
    db.commit()
    db.refresh(lead)

    # 1. Trigger AI Lead Scoring
    ai_result = gemini_service.score_lead(
        name=lead.name,
        requirement=lead.requirement or "",
        interest=lead.interest or ""
    )
    
    # Store AI analysis
    ai_analysis = AIAnalysis(
        lead_id=lead.id,
        score=ai_result["score"],
        sentiment="Neutral",  # Initial sentiment is neutral
        summary=f"Initial evaluation: {ai_result['reason']}",
        recommendations="Follow up via WhatsApp to verify interest details."
    )
    db.add(ai_analysis)
    
    # Update lead fields based on AI analysis
    lead.priority = ai_result["priority"]
    db.add(lead)
    
    # 2. Create activity log
    activity = Activity(
        lead_id=lead.id,
        action="Lead manually created and graded by AI"
    )
    db.add(activity)

    # 3. Create Notification for Admin (or assigned user)
    admins = db.query(User).filter(User.role == "Admin").all()
    for admin in admins:
        notification = Notification(
            user_id=admin.id,
            title="🆕 New Lead Added",
            message=f"Lead '{lead.name}' was created. AI Score: {ai_result['score']} ({ai_result['priority']})"
        )
        db.add(notification)
        
        # Email Alert for High Priority
        if ai_result["priority"] == "High" and admin.email:
            email_service.notify_admin_new_lead(
                admin_email=admin.email,
                lead_name=lead.name,
                lead_score=ai_result["score"],
                priority=ai_result["priority"]
            )

    db.commit()
    db.refresh(lead)

    # 4. Sync to Google Sheets
    sheets_service.sync_lead_to_sheet(
        lead_id=lead.id,
        lead_data={
            "name": lead.name,
            "phone": lead.phone,
            "email": lead.email,
            "city": lead_in.interest or "", # Interest/City placeholder
            "interest": lead.interest,
            "requirement": lead.requirement,
            "status": lead.status,
            "score": ai_result["score"],
            "priority": ai_result["priority"]
        }
    )

    return lead

@router.put("/{lead_id}", response_model=LeadOut)
def update_lead(
    lead_id: int,
    lead_in: LeadUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(deps.get_current_user)
):
    """
    Update lead details, record activity log, and trigger Google Sheets updates.
    """
    lead = db.query(Lead).filter(Lead.id == lead_id).first()
    if not lead:
        raise HTTPException(status_code=404, detail="Lead not found")
        
    if current_user.role != "Admin" and lead.assigned_to_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to edit this lead."
        )

    # Check for state changes to log activities
    status_changed = False
    old_status = lead.status
    assignee_changed = False
    old_assignee = lead.assigned_to_id

    # Update fields
    update_data = lead_in.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        if field == "status" and value != old_status:
            status_changed = True
        if field == "assigned_to_id" and value != old_assignee:
            assignee_changed = True
        setattr(lead, field, value)

    db.add(lead)
    db.commit()
    db.refresh(lead)

    # Log specific updates
    if status_changed:
        activity = Activity(
            lead_id=lead.id,
            action=f"Lead pipeline status updated from '{old_status}' to '{lead.status}'"
        )
        db.add(activity)

        # Notify Executive if status changed to Qualified
        if lead.status == "Qualified" and lead.assigned_to_id:
            notification = Notification(
                user_id=lead.assigned_to_id,
                title="🚨 Lead Qualified!",
                message=f"Lead '{lead.name}' is qualified. Action required."
            )
            db.add(notification)
            if lead.assigned_executive and lead.assigned_executive.email:
                email_service.notify_executive_assigned_lead(
                    exec_email=lead.assigned_executive.email,
                    lead_name=lead.name,
                    priority=lead.priority
                )

    if assignee_changed:
        exec_name = "Unassigned"
        if lead.assigned_to_id:
            assigned_exec = db.query(User).filter(User.id == lead.assigned_to_id).first()
            if assigned_exec:
                exec_name = assigned_exec.name
                
                # Notify the newly assigned Executive
                notification = Notification(
                    user_id=assigned_exec.id,
                    title="💼 Lead Assigned",
                    message=f"You have been assigned to lead '{lead.name}'."
                )
                db.add(notification)
                if assigned_exec.email:
                    email_service.notify_executive_assigned_lead(
                        exec_email=assigned_exec.email,
                        lead_name=lead.name,
                        priority=lead.priority
                    )
        
        activity = Activity(
            lead_id=lead.id,
            action=f"Lead owner updated to: {exec_name}"
        )
        db.add(activity)

    db.commit()
    db.refresh(lead)

    # Sync updates back to Google Sheet
    score = lead.ai_analysis.score if lead.ai_analysis else 0
    sheets_service.sync_lead_to_sheet(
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

    return lead

@router.delete("/{lead_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_lead(
    lead_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(deps.get_current_active_admin)
):
    """
    Deletes a lead from the CRM. Admin only.
    """
    lead = db.query(Lead).filter(Lead.id == lead_id).first()
    if not lead:
        raise HTTPException(status_code=404, detail="Lead not found")
        
    db.delete(lead)
    db.commit()
    return None
