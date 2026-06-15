import logging
from datetime import datetime, timedelta, timezone
from sqlalchemy.orm import Session
from app.models.lead import Lead
from app.models.activity import Activity
from app.models.notification import Notification
from app.models.conversation import Conversation
from app.services.whatsapp_service import whatsapp_service
from app.services.email_service import email_service

logger = logging.getLogger(__name__)

class AutomationService:
    @staticmethod
    def run_automation_rules(db: Session):
        """
        Executes automated CRM trigger checks.
        Can be scheduled to run via a background thread, cron, or manually triggered.
        """
        now = datetime.utcnow()
        logger.info(f"Running CRM automation rules at {now.isoformat()}")

        # Rule 1: If lead status is 'New' for more than 24 hours, send a reminder
        new_leads = db.query(Lead).filter(
            Lead.status == "New",
            Lead.created_at <= now - timedelta(hours=24)
        ).all()
        
        for lead in new_leads:
            # Check if we already sent an automated reminder in the conversation log
            reminder_sent = db.query(Conversation).filter(
                Conversation.lead_id == lead.id,
                Conversation.sender == "System",
                Conversation.message.like("%automated follow-up%")
            ).first()
            
            if not reminder_sent:
                # Send simulated template
                whatsapp_service.send_template_message(
                    to_phone=lead.phone,
                    template_name="new_lead_reminder_24h"
                )
                # Log conversation
                conv = Conversation(
                    lead_id=lead.id,
                    sender="System",
                    message="[Automated Follow-up] Hi, we noticed you contacted us yesterday. Let us know if you would like to speak to an advisor.",
                    status="Sent"
                )
                db.add(conv)
                # Log activity
                act = Activity(
                    lead_id=lead.id,
                    action="Automated 24h follow-up message sent"
                )
                db.add(act)
                # Transition status to 'Contacted' automatically
                lead.status = "Contacted"
                logger.info(f"Triggered 24h reminder for lead {lead.name} (ID: {lead.id})")

        # Rule 2: If lead status is 'Interested' for more than 3 days, send a follow-up
        interested_leads = db.query(Lead).filter(
            Lead.status == "Interested",
            Lead.updated_at <= now - timedelta(days=3)
        ).all()
        
        for lead in interested_leads:
            followup_sent = db.query(Conversation).filter(
                Conversation.lead_id == lead.id,
                Conversation.sender == "System",
                Conversation.message.like("%3-day check-in%")
            ).first()
            
            if not followup_sent:
                whatsapp_service.send_template_message(
                    to_phone=lead.phone,
                    template_name="interested_followup_3d"
                )
                conv = Conversation(
                    lead_id=lead.id,
                    sender="System",
                    message="[Automated 3-day check-in] Hi! Just checking if you have any questions about our curriculum or pricing details.",
                    status="Sent"
                )
                db.add(conv)
                act = Activity(
                    lead_id=lead.id,
                    action="Automated 3-day follow-up message sent"
                )
                db.add(act)
                logger.info(f"Triggered 3-day follow-up for lead {lead.name} (ID: {lead.id})")

        # Rule 3: If lead status is 'Qualified', notify the sales executive
        qualified_leads = db.query(Lead).filter(
            Lead.status == "Qualified"
        ).all()
        
        for lead in qualified_leads:
            if lead.assigned_to_id:
                # Check if notification already exists
                notif_exists = db.query(Notification).filter(
                    Notification.user_id == lead.assigned_to_id,
                    Notification.title.like(f"%Lead Qualified%")
                ).first()
                
                if not notif_exists:
                    notif = Notification(
                        user_id=lead.assigned_to_id,
                        title="🚨 Lead Qualified!",
                        message=f"Lead '{lead.name}' has been qualified. Please follow up and convert.",
                        status="Unread"
                    )
                    db.add(notif)
                    
                    # Also notify executive by email if their email is available
                    if lead.assigned_executive and lead.assigned_executive.email:
                        email_service.notify_executive_assigned_lead(
                            exec_email=lead.assigned_executive.email,
                            lead_name=lead.name,
                            priority=lead.priority
                        )
                        
                    act = Activity(
                        lead_id=lead.id,
                        action=f"Notification sent to executive {lead.assigned_executive.name} (Lead Qualified)"
                    )
                    db.add(act)
                    logger.info(f"Triggered executive notification for qualified lead {lead.name} (ID: {lead.id})")

        db.commit()

automation_service = AutomationService()
