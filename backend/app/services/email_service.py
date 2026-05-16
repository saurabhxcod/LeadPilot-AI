import logging
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from typing import Optional
from app.core.config import settings

logger = logging.getLogger(__name__)

class EmailService:
    def __init__(self):
        self.host = settings.SMTP_HOST
        self.port = settings.SMTP_PORT
        self.username = settings.SMTP_USER
        self.password = settings.SMTP_PASSWORD
        self.from_email = settings.EMAILS_FROM_EMAIL
        self.from_name = settings.EMAILS_FROM_NAME
        
        if self.host and self.username and self.password:
            self.enabled = True
            logger.info("SMTP Email Service initialized in Production Mode.")
        else:
            self.enabled = False
            logger.warning("SMTP settings missing. Running Email Service in Simulation Mode.")

    def send_email(
        self, 
        to_email: str, 
        subject: str, 
        html_content: str,
        text_content: Optional[str] = None
    ) -> bool:
        """
        Sends an HTML email to the specified recipient.
        """
        if not self.enabled:
            logger.info(f"[Simulated Email] Sent to: {to_email} | Subject: {subject}")
            logger.debug(f"[Simulated Email Content] {text_content or html_content}")
            return True

        try:
            message = MIMEMultipart("alternative")
            message["Subject"] = subject
            message["From"] = f"{self.from_name} <{self.from_email}>"
            message["To"] = to_email

            if text_content:
                message.attach(MIMEText(text_content, "plain"))
            message.attach(MIMEText(html_content, "html"))

            with smtplib.SMTP(self.host, self.port) as server:
                server.starttls()
                server.login(self.username, self.password)
                server.sendmail(self.from_email, to_email, message.as_string())
            
            logger.info(f"Email successfully sent to {to_email}")
            return True
        except Exception as e:
            logger.error(f"Failed to send email to {to_email}: {e}")
            return False

    def notify_admin_new_lead(self, admin_email: str, lead_name: str, lead_score: int, priority: str):
        subject = f"🚨 New High Priority Lead: {lead_name} ({priority})"
        html_content = f"""
        <html>
            <body>
                <h2>New Lead Alert</h2>
                <p>A new lead has entered the LeadPilot CRM.</p>
                <ul>
                    <li><strong>Name:</strong> {lead_name}</li>
                    <li><strong>AI Intent Score:</strong> {lead_score}/100</li>
                    <li><strong>Priority:</strong> {priority}</li>
                </ul>
                <p><a href="http://localhost:5173/leads">View Lead in CRM Dashboard</a></p>
            </body>
        </html>
        """
        text_content = f"New Lead Alert: {lead_name} entered CRM. AI Score: {lead_score}, Priority: {priority}."
        return self.send_email(admin_email, subject, html_content, text_content)

    def notify_executive_assigned_lead(self, exec_email: str, lead_name: str, priority: str):
        subject = f"💼 New Lead Assigned: {lead_name}"
        html_content = f"""
        <html>
            <body>
                <h2>Lead Assignment Notice</h2>
                <p>You have been assigned a new lead: <strong>{lead_name}</strong>.</p>
                <p>Priority level: <strong>{priority}</strong>.</p>
                <p>Please log in to your portal and follow up.</p>
            </body>
        </html>
        """
        text_content = f"You have been assigned a new lead: {lead_name} (Priority: {priority})."
        return self.send_email(exec_email, subject, html_content, text_content)

email_service = EmailService()
