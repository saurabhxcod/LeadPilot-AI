import sys
sys.path.insert(0, '.')
from app.core.config import settings

print("=== SMTP Config Loaded ===")
print(f"Host     : {settings.SMTP_HOST}")
print(f"Port     : {settings.SMTP_PORT}")
print(f"User     : {settings.SMTP_USER}")
masked = "*" * len(settings.SMTP_PASSWORD) if settings.SMTP_PASSWORD else "NOT SET"
print(f"Password : {masked}")
print(f"From     : {settings.EMAILS_FROM_EMAIL}")
print()

from app.services.email_service import email_service
print(f"Service enabled: {email_service.enabled}")
print()

if not email_service.enabled:
    print("FAILED: Email service is still in Simulation Mode.")
    print("Check that SMTP_HOST, SMTP_USER and SMTP_PASSWORD are all set in .env")
    sys.exit(1)

print("Sending test email to:", settings.SMTP_USER)

html_body = """
<div style="font-family: 'Helvetica Neue', sans-serif; max-width: 600px; margin: 0 auto; background: #0f1117; color: #fff; padding: 40px; border-radius: 16px;">
  <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 24px;">
    <div style="background: linear-gradient(135deg, #DAA464, #DEC384); width: 40px; height: 40px; border-radius: 10px; display: flex; align-items: center; justify-content: center;">
      <span style="font-size: 20px;">✦</span>
    </div>
    <div>
      <div style="font-weight: 800; font-size: 18px; color: #DAA464;">LeadPilot AI</div>
      <div style="font-size: 11px; color: rgba(255,255,255,0.4); letter-spacing: 2px; text-transform: uppercase;">CRM Platform</div>
    </div>
  </div>

  <h2 style="font-size: 22px; font-weight: 800; margin: 0 0 12px;">Email Service is Live ✅</h2>
  <p style="color: rgba(255,255,255,0.65); font-size: 14px; line-height: 1.7; margin: 0 0 24px;">
    Your SMTP integration is working correctly. LeadPilot AI will now deliver automated alerts directly to your inbox:
  </p>
  
  <ul style="color: rgba(255,255,255,0.65); font-size: 14px; line-height: 2; padding-left: 20px; margin: 0 0 32px;">
    <li>New high-priority lead alerts (Gemini AI scored)</li>
    <li>Lead assignment notifications for Sales Executives</li>
  </ul>

  <div style="background: rgba(218,164,100,0.1); border: 1px solid rgba(218,164,100,0.2); border-radius: 12px; padding: 16px; font-size: 13px; color: rgba(255,255,255,0.5);">
    Sent from LeadPilot AI &nbsp;•&nbsp; {from_email}
  </div>
</div>
""".format(from_email=settings.EMAILS_FROM_EMAIL)

text_body = "LeadPilot AI SMTP Test: Your email service is live and working! Automated alerts are now enabled."

result = email_service.send_email(
    to_email=settings.SMTP_USER,
    subject="✅ LeadPilot AI — SMTP Email Service Active",
    html_content=html_body,
    text_content=text_body
)

if result:
    print()
    print("=" * 50)
    print("SUCCESS! Test email delivered to:", settings.SMTP_USER)
    print("Check your inbox (and spam folder if not visible).")
    print("=" * 50)
else:
    print()
    print("FAILED — SMTP connection error. Check credentials in .env")
    sys.exit(1)
