import logging
import uuid
import requests
<<<<<<< HEAD
from typing import Dict, Any, Optional, List
=======
from typing import Dict, Any, Optional
>>>>>>> origin/main
from app.core.config import settings

logger = logging.getLogger(__name__)

<<<<<<< HEAD
WHATSAPP_API_VERSION = "v20.0"
WHATSAPP_API_BASE = f"https://graph.facebook.com/{WHATSAPP_API_VERSION}"


=======
>>>>>>> origin/main
class WhatsAppService:
    def __init__(self):
        self.phone_id = settings.WHATSAPP_PHONE_NUMBER_ID
        self.access_token = settings.WHATSAPP_ACCESS_TOKEN
<<<<<<< HEAD
        self.business_account_id = settings.WHATSAPP_BUSINESS_ACCOUNT_ID
        self.simulation = settings.WHATSAPP_SIMULATION_MODE

        # Disable simulation if real credentials are present
        if self.phone_id and self.access_token:
            self.simulation = False
            logger.info(
                f"WhatsApp Cloud API initialized in Production Mode. "
                f"Phone Number ID: {self.phone_id}"
            )
        else:
            self.simulation = True
            logger.warning(
                "WhatsApp credentials missing. Running WhatsApp Service in Simulation Mode."
            )

    def _headers(self) -> Dict[str, str]:
        return {
            "Authorization": f"Bearer {self.access_token}",
            "Content-Type": "application/json",
        }

    def send_template_message(
        self,
        to_phone: str,
        template_name: str,
        language_code: str = "en_US",
        components: Optional[list] = None,
    ) -> Dict[str, Any]:
        """
        Sends an approved Meta template message via WhatsApp Cloud API.
        In simulation mode returns a fake success response.
        """
        if self.simulation:
            message_id = f"sim_tpl_{uuid.uuid4().hex[:12]}"
            logger.info(
                f"[Simulated WhatsApp] Template '{template_name}' sent to {to_phone}. "
                f"Msg ID: {message_id}"
            )
=======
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
>>>>>>> origin/main
            return {
                "success": True,
                "message_id": message_id,
                "status": "Sent",
<<<<<<< HEAD
                "details": f"Simulated template '{template_name}' successfully sent.",
            }

        url = f"{WHATSAPP_API_BASE}/{self.phone_id}/messages"
        payload: Dict[str, Any] = {
=======
                "details": f"Simulated template '{template_name}' successfully sent."
            }

        url = f"https://graph.facebook.com/v19.0/{self.phone_id}/messages"
        headers = {
            "Authorization": f"Bearer {self.access_token}",
            "Content-Type": "application/json"
        }
        payload = {
>>>>>>> origin/main
            "messaging_product": "whatsapp",
            "to": to_phone,
            "type": "template",
            "template": {
                "name": template_name,
<<<<<<< HEAD
                "language": {"code": language_code},
            },
=======
                "language": {
                    "code": language_code
                }
            }
>>>>>>> origin/main
        }
        if components:
            payload["template"]["components"] = components

        try:
<<<<<<< HEAD
            response = requests.post(
                url, json=payload, headers=self._headers(), timeout=15
            )
            response_data = response.json()
            if response.status_code == 200:
                msg_id = (
                    response_data.get("messages", [{}])[0].get("id", "unknown_id")
                )
                logger.info(
                    f"[WhatsApp Live] Template '{template_name}' sent to {to_phone}. "
                    f"Msg ID: {msg_id}"
                )
=======
            response = requests.post(url, json=payload, headers=headers, timeout=10)
            response_data = response.json()
            if response.status_code == 200:
                msg_id = response_data.get("messages", [{}])[0].get("id", "unknown_id")
>>>>>>> origin/main
                return {
                    "success": True,
                    "message_id": msg_id,
                    "status": "Sent",
<<<<<<< HEAD
                    "details": response_data,
                }
            else:
                error_msg = (
                    response_data.get("error", {}).get("message", "Unknown API error")
                )
                error_code = response_data.get("error", {}).get("code", 0)
                logger.error(
                    f"[WhatsApp API Error {error_code}] Template '{template_name}' "
                    f"to {to_phone}: {error_msg}"
                )
=======
                    "details": response_data
                }
            else:
                logger.error(f"WhatsApp Cloud API Error: {response_data}")
>>>>>>> origin/main
                return {
                    "success": False,
                    "message_id": None,
                    "status": "Failed",
<<<<<<< HEAD
                    "details": f"[{error_code}] {error_msg}",
                }
        except requests.Timeout:
            logger.error("WhatsApp API request timed out.")
            return {"success": False, "message_id": None, "status": "Timeout", "details": "Request timed out."}
        except Exception as e:
            logger.error(f"WhatsApp template send failed: {e}")
            return {"success": False, "message_id": None, "status": "Failed", "details": str(e)}

    def send_text_message(self, to_phone: str, text: str) -> Dict[str, Any]:
        """
        Sends a free-text message (within 24h customer-initiated session window).
        """
        if self.simulation:
            message_id = f"sim_txt_{uuid.uuid4().hex[:12]}"
            logger.info(
                f"[Simulated WhatsApp] Text to {to_phone}: '{text}'. Msg ID: {message_id}"
            )
=======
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
>>>>>>> origin/main
            return {
                "success": True,
                "message_id": message_id,
                "status": "Sent",
<<<<<<< HEAD
                "details": "Simulated text message sent successfully.",
            }

        url = f"{WHATSAPP_API_BASE}/{self.phone_id}/messages"
=======
                "details": "Simulated text message sent successfully."
            }

        url = f"https://graph.facebook.com/v19.0/{self.phone_id}/messages"
        headers = {
            "Authorization": f"Bearer {self.access_token}",
            "Content-Type": "application/json"
        }
>>>>>>> origin/main
        payload = {
            "messaging_product": "whatsapp",
            "recipient_type": "individual",
            "to": to_phone,
            "type": "text",
<<<<<<< HEAD
            "text": {"preview_url": False, "body": text},
        }

        try:
            response = requests.post(
                url, json=payload, headers=self._headers(), timeout=15
            )
            response_data = response.json()
            if response.status_code == 200:
                msg_id = (
                    response_data.get("messages", [{}])[0].get("id", "unknown_id")
                )
                logger.info(
                    f"[WhatsApp Live] Text sent to {to_phone}. Msg ID: {msg_id}"
                )
=======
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
>>>>>>> origin/main
                return {
                    "success": True,
                    "message_id": msg_id,
                    "status": "Sent",
<<<<<<< HEAD
                    "details": response_data,
                }
            else:
                error_msg = response_data.get("error", {}).get("message", "API Error")
                error_code = response_data.get("error", {}).get("code", 0)
                logger.error(f"[WhatsApp Text Error {error_code}] {error_msg}")
=======
                    "details": response_data
                }
            else:
                logger.error(f"WhatsApp text send failed: {response_data}")
>>>>>>> origin/main
                return {
                    "success": False,
                    "message_id": None,
                    "status": "Failed",
<<<<<<< HEAD
                    "details": f"[{error_code}] {error_msg}",
                }
        except requests.Timeout:
            logger.error("WhatsApp API request timed out.")
            return {"success": False, "message_id": None, "status": "Timeout", "details": "Request timed out."}
        except Exception as e:
            logger.error(f"WhatsApp text send failed: {e}")
            return {"success": False, "message_id": None, "status": "Failed", "details": str(e)}

    def get_approved_templates(self) -> List[Dict[str, Any]]:
        """
        Fetches all APPROVED message templates from Meta Business Account.
        Falls back to empty list on failure or simulation mode.
        """
        if self.simulation or not self.business_account_id:
            return [
                {"name": "hello_world", "title": "Hello World (Demo)", "status": "APPROVED", "language": "en_US"},
            ]

        url = (
            f"{WHATSAPP_API_BASE}/{self.business_account_id}/message_templates"
            f"?status=APPROVED&limit=20"
        )
        try:
            response = requests.get(
                url,
                headers={"Authorization": f"Bearer {self.access_token}"},
                timeout=10,
            )
            if response.status_code == 200:
                data = response.json().get("data", [])
                templates = []
                for t in data:
                    # Extract body text from components
                    body_text = ""
                    for comp in t.get("components", []):
                        if comp.get("type") == "BODY":
                            body_text = comp.get("text", "")
                            break
                    templates.append({
                        "name": t["name"],
                        "title": t["name"].replace("_", " ").title(),
                        "body": body_text,
                        "status": t.get("status", "APPROVED"),
                        "language": t.get("language", "en_US"),
                        "category": t.get("category", "UTILITY"),
                        "id": t.get("id"),
                    })
                return templates
            else:
                logger.error(f"Failed to fetch templates: {response.json()}")
                return []
        except Exception as e:
            logger.error(f"Error fetching WhatsApp templates: {e}")
            return []

    def mark_message_read(self, message_id: str) -> bool:
        """
        Marks a received WhatsApp message as read (shows double blue tick).
        """
        if self.simulation:
            return True

        url = f"{WHATSAPP_API_BASE}/{self.phone_id}/messages"
        payload = {
            "messaging_product": "whatsapp",
            "status": "read",
            "message_id": message_id,
        }
        try:
            response = requests.post(
                url, json=payload, headers=self._headers(), timeout=10
            )
            return response.status_code == 200
        except Exception as e:
            logger.error(f"Failed to mark message as read: {e}")
            return False

=======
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
>>>>>>> origin/main

whatsapp_service = WhatsAppService()
