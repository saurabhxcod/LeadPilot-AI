import logging
<<<<<<< HEAD
from typing import Dict, Any, List
=======
from typing import Dict, Any, Optional
>>>>>>> origin/main
from fastapi import APIRouter, Depends, HTTPException, Query, status, Response
from sqlalchemy.orm import Session
from app.api import deps
from app.core.config import settings
from app.core.database import get_db
from app.models.user import User
from app.models.lead import Lead
from app.models.conversation import Conversation
from app.models.activity import Activity
from app.models.ai_analysis import AIAnalysis
from app.models.notification import Notification
from app.services.whatsapp_service import whatsapp_service
from app.services.gemini_service import gemini_service

router = APIRouter()
logger = logging.getLogger(__name__)

@router.get("/webhook")
def verify_webhook(
    hub_mode: str = Query(None, alias="hub.mode"),
    hub_challenge: str = Query(None, alias="hub.challenge"),
    hub_verify_token: str = Query(None, alias="hub.verify_token")
):
    """
    Verification endpoint for Meta WhatsApp webhook setup.
    """
    if hub_mode == "subscribe" and hub_verify_token == settings.WHATSAPP_VERIFY_TOKEN:
        logger.info("WhatsApp Webhook verified successfully.")
        return Response(content=hub_challenge, media_type="text/plain")
        
    logger.warning("WhatsApp Webhook verification failed. Tokens mismatch.")
    raise HTTPException(
        status_code=status.HTTP_403_FORBIDDEN,
        detail="Verification token mismatch"
    )

@router.post("/webhook")
def process_webhook_events(
    payload: Dict[str, Any],
    db: Session = Depends(get_db)
):
    """
    Meta WhatsApp webhook receiver. Processes delivery status updates and customer replies.
    """
    # 1. Check if the payload has values/messages
    entry = payload.get("entry", [])
    if not entry:
        return {"status": "ignored"}
        
    changes = entry[0].get("changes", [])
    if not changes:
        return {"status": "ignored"}
        
    value = changes[0].get("value", {})
    
    # Check for status updates (sent, delivered, read)
    statuses = value.get("statuses", [])
    if statuses:
        status_update = statuses[0]
        msg_id = status_update.get("id")
        msg_status = status_update.get("status")  # sent, delivered, read, failed
        
        # In real-world, map msg_id to conversation model and update
        logger.info(f"WhatsApp status update: Msg ID {msg_id} status is now {msg_status}")
        return {"status": "processed", "type": "status_update"}

    # Check for incoming messages
    messages = value.get("messages", [])
    if messages:
        msg = messages[0]
        sender_phone = msg.get("from")  # Lead's phone number
        text_body = msg.get("text", {}).get("body", "")
<<<<<<< HEAD
        incoming_msg_id = msg.get("id")
        
        if text_body and sender_phone:
            # Mark message as read (double blue tick)
            if incoming_msg_id:
                whatsapp_service.mark_message_read(incoming_msg_id)
            
=======
        
        if text_body and sender_phone:
>>>>>>> origin/main
            # Clean phone and query lead
            # Try to match leads with phone matching sender_phone
            lead = db.query(Lead).filter(
                (Lead.phone.like(f"%{sender_phone}%")) | (Lead.phone == sender_phone)
            ).first()
            
            if lead:
                # Store message in DB
                conv = Conversation(
                    lead_id=lead.id,
                    message=text_body,
                    sender="Lead",
                    status="Delivered"
                )
                db.add(conv)
                
                # Analyze sentiment via Gemini
                sentiment = gemini_service.sentiment_analysis(text_body)
                
                ai_analysis = db.query(AIAnalysis).filter(AIAnalysis.lead_id == lead.id).first()
                if not ai_analysis:
                    ai_analysis = AIAnalysis(lead_id=lead.id)
                ai_analysis.sentiment = sentiment
                db.add(ai_analysis)
                
                # Create Activity Feed
                act = Activity(
                    lead_id=lead.id,
                    action=f"WhatsApp reply received: '{text_body[:40]}...'"
                )
                db.add(act)
                
                # Create Notification
                if lead.assigned_to_id:
                    notif = Notification(
                        user_id=lead.assigned_to_id,
                        title="💬 New Message Received",
                        message=f"'{lead.name}' sent: {text_body[:50]}"
                    )
                    db.add(notif)
                
                db.commit()
                logger.info(f"Processed incoming message from lead {lead.name} (Phone: {sender_phone})")
                return {"status": "processed", "type": "incoming_message"}
                
    return {"status": "ignored"}

@router.post("/send-template")
def send_template(
    lead_id: int,
    template_name: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(deps.get_current_user)
):
    """
    Dispatches a structured WhatsApp template message to a lead.
    """
    lead = db.query(Lead).filter(Lead.id == lead_id).first()
    if not lead:
        raise HTTPException(status_code=404, detail="Lead not found")
        
    if current_user.role != "Admin" and lead.assigned_to_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to message this lead."
        )

    res = whatsapp_service.send_template_message(
        to_phone=lead.phone,
        template_name=template_name
    )
    
    if res.get("success"):
        conv = Conversation(
            lead_id=lead.id,
            message=f"[Template: {template_name}] (Sent via WhatsApp)",
            sender="Executive",
            status="Sent"
        )
        db.add(conv)
        
        act = Activity(
            lead_id=lead.id,
            action=f"WhatsApp Template '{template_name}' sent by {current_user.name}"
        )
        db.add(act)
        db.commit()
        return {"success": True, "message_id": res.get("message_id")}
    else:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Failed to send template: {res.get('details')}"
        )

@router.post("/simulate-incoming")
def simulate_incoming_message(
    phone: str,
    message: str,
    db: Session = Depends(get_db)
):
    """
    Simulates a WhatsApp message from a customer.
    Used for testing the webhook workflow locally.
    """
    lead = db.query(Lead).filter(Lead.phone.like(f"%{phone}%")).first()
    if not lead:
        raise HTTPException(status_code=404, detail="Lead with this phone number not found in CRM.")
        
    # Save conversation message
    conv = Conversation(
        lead_id=lead.id,
        message=message,
        sender="Lead",
        status="Read"
    )
    db.add(conv)
    
    # Run sentiment check via Gemini
    sentiment = gemini_service.sentiment_analysis(message)
    
    ai_analysis = db.query(AIAnalysis).filter(AIAnalysis.lead_id == lead.id).first()
    if not ai_analysis:
        ai_analysis = AIAnalysis(
            lead_id=lead.id,
            score=50
        )
    ai_analysis.sentiment = sentiment
    db.add(ai_analysis)
    
    # Log Activity
    act = Activity(
        lead_id=lead.id,
        action=f"[Simulated reply] Customer reply: '{message}' (Sentiment: {sentiment})"
    )
    db.add(act)
    
    # Notify Owner
    if lead.assigned_to_id:
        notif = Notification(
            user_id=lead.assigned_to_id,
            title="💬 Message from " + lead.name,
            message=message
        )
        db.add(notif)
        
    db.commit()
    return {
        "success": True,
        "lead": lead.name,
        "sentiment": sentiment,
        "details": "Simulated reply logged in timeline."
    }
<<<<<<< HEAD
@router.get("/templates", response_model=List[Dict])
def get_whatsapp_templates(
    current_user: User = Depends(deps.get_current_user)
):
    """
    Returns all APPROVED WhatsApp message templates from the connected
    Meta Business Account. In simulation mode returns demo templates.
    """
    templates = whatsapp_service.get_approved_templates()
    return templates


@router.get("/status")
def get_whatsapp_status(
    current_user: User = Depends(deps.get_current_user)
):
    """
    Returns the current WhatsApp integration status (live vs simulation).
    """
    return {
        "simulation_mode": whatsapp_service.simulation,
        "phone_number_id": whatsapp_service.phone_id,
        "business_account_id": whatsapp_service.business_account_id,
        "api_version": "v20.0",
        "connected": not whatsapp_service.simulation,
    }
=======
>>>>>>> origin/main
