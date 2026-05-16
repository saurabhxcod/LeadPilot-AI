from typing import List
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.api import deps
from app.core.database import get_db
from app.models.user import User
from app.models.lead import Lead
from app.models.conversation import Conversation
from app.models.activity import Activity
from app.schemas.conversation import ConversationCreate, ConversationOut
from app.schemas.activity import ActivityOut
from app.services.whatsapp_service import whatsapp_service

router = APIRouter()

@router.get("/{lead_id}", response_model=List[ConversationOut])
def read_conversations(
    lead_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(deps.get_current_user)
):
    """
    Fetch message timeline for a specific lead.
    """
    lead = db.query(Lead).filter(Lead.id == lead_id).first()
    if not lead:
        raise HTTPException(status_code=404, detail="Lead not found")
        
    if current_user.role != "Admin" and lead.assigned_to_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to view conversations for this lead."
        )
        
    return db.query(Conversation).filter(Conversation.lead_id == lead_id).order_by(Conversation.timestamp.asc()).all()

@router.get("/{lead_id}/activities", response_model=List[ActivityOut])
def read_lead_activities(
    lead_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(deps.get_current_user)
):
    """
    Fetch CRM activity logs for a specific lead.
    """
    lead = db.query(Lead).filter(Lead.id == lead_id).first()
    if not lead:
        raise HTTPException(status_code=404, detail="Lead not found")
        
    if current_user.role != "Admin" and lead.assigned_to_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to view activities for this lead."
        )
        
    return db.query(Activity).filter(Activity.lead_id == lead_id).order_by(Activity.created_at.desc()).all()

@router.get("/activities/all", response_model=List[ActivityOut])
def read_all_activities(
    db: Session = Depends(get_db),
    current_user: User = Depends(deps.get_current_user)
):
    """
    Fetch global recent activities for dashboard activity feed.
    """
    if current_user.role == "Admin":
        return db.query(Activity).order_by(Activity.created_at.desc()).limit(10).all()
    else:
        return db.query(Activity).join(Lead).filter(Lead.assigned_to_id == current_user.id).order_by(Activity.created_at.desc()).limit(10).all()

@router.post("/", response_model=ConversationOut, status_code=status.HTTP_201_CREATED)
def send_message(
    message_in: ConversationCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(deps.get_current_user)
):
    """
    Send a manual text message to the lead via WhatsApp Cloud API.
    """
    lead = db.query(Lead).filter(Lead.id == message_in.lead_id).first()
    if not lead:
        raise HTTPException(status_code=404, detail="Lead not found")
        
    if current_user.role != "Admin" and lead.assigned_to_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to send messages to this lead."
        )

    # Trigger sending WhatsApp message
    res = whatsapp_service.send_text_message(
        to_phone=lead.phone,
        text=message_in.message
    )
    
    # Save message in database
    message = Conversation(
        lead_id=lead.id,
        message=message_in.message,
        sender="Executive",
        status="Sent" if res.get("success") else "Failed"
    )
    db.add(message)
    
    # Save activity
    activity = Activity(
        lead_id=lead.id,
        action=f"WhatsApp message sent by {current_user.name}" + ("" if res.get("success") else " (Failed)")
    )
    db.add(activity)
    
    db.commit()
    db.refresh(message)
    return message
