import logging
import uuid
import requests
from typing import Dict, Any, Optional
from app.core.config import settings

logger = logging.getLogger(__name__)

class WhatsAppService:
    def __init__(self):
        self.phone_id = settings.WHATSAPP_PHONE_NUMBER_ID
        self.access_token = settings.WHATSAPP_ACCESS_TOKEN
        self.simulation = settings.WHATSAPP_SIMULATION_MODE
        
        # Disable simulation if keys are explicitly provided
        if self.phone_id and self.access_token:
            self.simulation = False
            logger.info("WhatsApp Cloud API initialized in Production Mode.")
        else:
            self.simulation = True
            logger.warning("WhatsApp credentials missing. Running WhatsApp Service in Simulation Mode.")

    def send_template_message(
        self, 
        to_phone: str, 
        template_name: str, 
        language_code: str = "en_US", 
        components: Optional[list] = None
    ) -> Dict[str, Any]:
        """
        Sends an approved Meta template message.
        """
        if self.simulation:
            message_id = f"sim_tpl_{uuid.uuid4().hex[:12]}"
            logger.info(f"[Simulated WhatsApp] Template '{template_name}' sent to {to_phone}. Msg ID: {message_id}")
            return {
                "success": True,
                "message_id": message_id,
                "status": "Sent",
                "details": f"Simulated template '{template_name}' successfully sent."
            }

        url = f"https://graph.facebook.com/v19.0/{self.phone_id}/messages"
        headers = {
            "Authorization": f"Bearer {self.access_token}",
            "Content-Type": "application/json"
        }
        payload = {
            "messaging_product": "whatsapp",
            "to": to_phone,
            "type": "template",
            "template": {
                "name": template_name,
                "language": {
                    "code": language_code
                }
            }
        }
        if components:
            payload["template"]["components"] = components

        try:
            response = requests.post(url, json=payload, headers=headers, timeout=10)
            response_data = response.json()
            if response.status_code == 200:
                msg_id = response_data.get("messages", [{}])[0].get("id", "unknown_id")
                return {
                    "success": True,
                    "message_id": msg_id,
                    "status": "Sent",
                    "details": response_data
                }
            else:
                logger.error(f"WhatsApp Cloud API Error: {response_data}")
                return {
                    "success": False,
                    "message_id": None,
                    "status": "Failed",
                    "details": response_data.get("error", {}).get("message", "API Error")
                }
        except Exception as e:
            logger.error(f"WhatsApp request failed: {e}")
            return {
                "success": False,
                "message_id": None,
                "status": "Failed",
                "details": str(e)
            }

    def send_text_message(self, to_phone: str, text: str) -> Dict[str, Any]:
        """
        Sends a free-text message (session message, within 24h window).
        """
        if self.simulation:
            message_id = f"sim_txt_{uuid.uuid4().hex[:12]}"
            logger.info(f"[Simulated WhatsApp] Text message sent to {to_phone}: {text}. Msg ID: {message_id}")
            return {
                "success": True,
                "message_id": message_id,
                "status": "Sent",
                "details": "Simulated text message sent successfully."
            }

        url = f"https://graph.facebook.com/v19.0/{self.phone_id}/messages"
        headers = {
            "Authorization": f"Bearer {self.access_token}",
            "Content-Type": "application/json"
        }
        payload = {
            "messaging_product": "whatsapp",
            "recipient_type": "individual",
            "to": to_phone,
            "type": "text",
            "text": {
                "preview_url": False,
                "body": text
            }
        }

        try:
            response = requests.post(url, json=payload, headers=headers, timeout=10)
            response_data = response.json()
            if response.status_code == 200:
                msg_id = response_data.get("messages", [{}])[0].get("id", "unknown_id")
                return {
                    "success": True,
                    "message_id": msg_id,
                    "status": "Sent",
                    "details": response_data
                }
            else:
                logger.error(f"WhatsApp text send failed: {response_data}")
                return {
                    "success": False,
                    "message_id": None,
                    "status": "Failed",
                    "details": response_data.get("error", {}).get("message", "API Error")
                }
        except Exception as e:
            logger.error(f"WhatsApp request failed: {e}")
            return {
                "success": False,
                "message_id": None,
                "status": "Failed",
                "details": str(e)
            }

whatsapp_service = WhatsAppService()
