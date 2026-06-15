import json
import logging
from typing import Dict, Any, List
from google import genai
from google.genai import types
from app.core.config import settings

logger = logging.getLogger(__name__)

class GeminiService:
    def __init__(self):
        self.api_key = settings.GEMINI_API_KEY
        if self.api_key:
            self.client = genai.Client(api_key=self.api_key)
            self.enabled = True
        else:
            self.client = None
            self.enabled = False
            logger.warning("GEMINI_API_KEY is not set. Running Gemini Service in Simulation Mode.")

    def score_lead(self, name: str, requirement: str, interest: str) -> Dict[str, Any]:
        """
        Analyzes intent, buying interest, urgency, and seriousness.
        Returns a dict: { "score": int, "priority": "High"|"Medium"|"Low", "reason": str }
        """
        if not self.enabled:
            # Simulated AI scoring based on keywords
            requirement_lower = (requirement or "").lower()
            interest_lower = (interest or "").lower()
            
            score = 50
            reason = "Standard lead entry details analyzed."
            
            if "admission" in requirement_lower or "placement" in requirement_lower:
                score += 35
                reason = "Highly interested in academic details, placement data, or program syllabus."
            elif "price" in requirement_lower or "cost" in requirement_lower or "fee" in requirement_lower:
                score += 20
                reason = "Lead is inquiring about product fees/pricing models."
            
            if "urgent" in requirement_lower or "immediately" in requirement_lower or "asap" in requirement_lower:
                score += 15
                reason += " Urgency indicator detected."

            score = min(score, 100)
            priority = "High" if score >= 80 else ("Medium" if score >= 50 else "Low")
            
            return {
                "score": score,
                "priority": priority,
                "reason": f"[Simulated AI] {reason}"
            }

        try:
            prompt = f"""
            Analyze the following lead parameters and perform intent scoring and classification.
            Name: {name}
            Interest: {interest}
            Requirement/Message: {requirement}
            
            Return a JSON object with:
            - score (integer from 0 to 100 reflecting conversion probability)
            - priority ("High", "Medium", or "Low")
            - reason (brief explanation of the intent, buying interest, and urgency)
            
            Ensure the response is ONLY valid JSON. No markdown backticks or extra text.
            """
            
            response = self.client.models.generate_content(
                model='gemini-2.5-flash',
                contents=prompt,
                config=types.GenerateContentConfig(
                    response_mime_type="application/json"
                )
            )
            
            data = json.loads(response.text.strip())
            return {
                "score": data.get("score", 50),
                "priority": data.get("priority", "Medium"),
                "reason": data.get("reason", "Lead intent assessed.")
            }
        except Exception as e:
            logger.error(f"Error calling Gemini API for Lead Scoring: {e}")
            return {
                "score": 60,
                "priority": "Medium",
                "reason": f"AI Assessment error: {str(e)}. Defaulted evaluation."
            }

    def generate_followup(self, lead_name: str, status: str, previous_messages: List[Dict[str, str]]) -> str:
        """
        Generates a personalized follow-up message based on current status and history.
        """
        history_str = ""
        for m in previous_messages[-5:]:
            sender = m.get("sender", "Unknown")
            msg = m.get("message", "")
            history_str += f"{sender}: {msg}\n"

        if not self.enabled:
            # Simulated Follow-Up generator
            if status == "New":
                return f"Hi {lead_name},\n\nThank you for reaching out to us. We received your request. Would you be free for a quick call today to discuss your requirements?\n\nBest regards,\nLeadPilot Team"
            elif status == "Interested":
                return f"Hi {lead_name},\n\nI hope you are doing well! Just wanted to follow up on our previous conversation. I would be happy to schedule a counseling session or share details. Would you like to connect this week?\n\nBest regards,\nLeadPilot Team"
            else:
                return f"Hi {lead_name},\n\nWe would love to help you with your inquiry. Let us know if you have any questions about our pricing plans or offerings.\n\nBest regards,\nLeadPilot Team"

        try:
            prompt = f"""
            Generate a personalized WhatsApp follow-up message for a prospect:
            Name: {lead_name}
            Current CRM Pipeline Status: {status}
            
            Recent Conversation History:
            {history_str}
            
            Requirements:
            - Keep it friendly, professional, and concise (suitable for WhatsApp).
            - Include a clear Call to Action (CTA) or question to prompt a reply.
            - Do not include placeholders like [Your Name]. Use 'LeadPilot Team' as the sender signature.
            """
            response = self.client.models.generate_content(
                model='gemini-2.5-flash',
                contents=prompt
            )
            return response.text.strip()
        except Exception as e:
            logger.error(f"Error calling Gemini API for Follow-up: {e}")
            return f"Hi {lead_name},\n\nFollowing up regarding your interest. Let us know a convenient time to discuss further.\n\nBest regards,\nLeadPilot Team"

    def sentiment_analysis(self, message: str) -> str:
        """
        Analyzes message sentiment. Returns: Positive, Neutral, or Negative.
        """
        if not self.enabled:
            msg_lower = message.lower()
            if any(word in msg_lower for word in ["yes", "good", "great", "proceed", "interested", "ok", "fine"]):
                return "Positive"
            if any(word in msg_lower for word in ["expensive", "no", "cancel", "stop", "bad", "high cost"]):
                return "Negative"
            return "Neutral"

        try:
            prompt = f"""
            Analyze the sentiment of the following customer message.
            Message: "{message}"
            
            Return exactly one of these words:
            Positive
            Neutral
            Negative
            """
            response = self.client.models.generate_content(
                model='gemini-2.5-flash',
                contents=prompt
            )
            result = response.text.strip()
            if "Positive" in result:
                return "Positive"
            elif "Negative" in result:
                return "Negative"
            return "Neutral"
        except Exception as e:
            logger.error(f"Error calling Gemini API for Sentiment: {e}")
            return "Neutral"

    def summarize_conversation(self, conversations: List[Dict[str, str]]) -> Dict[str, Any]:
        """
        Summarizes lengthy conversation log, extracting concerns and recommendations.
        """
        history_str = ""
        for m in conversations:
            sender = m.get("sender", "Unknown")
            msg = m.get("message", "")
            history_str += f"{sender}: {msg}\n"

        if not self.enabled or not conversations:
            return {
                "summary": "Conversations show initial inquiry and follow-up attempts.",
                "concerns": "Information request on pricing and course structure.",
                "recommendations": "Schedule counselor discovery call within 24 hours."
            }

        try:
            prompt = f"""
            Analyze the following WhatsApp message conversation history:
            {history_str}
            
            Generate:
            1. A concise summary of the conversation history.
            2. The customer's key concerns or pain points.
            3. The next recommended actions.
            
            Return the output in a JSON format with keys:
            - summary
            - concerns
            - recommendations
            """
            response = self.client.models.generate_content(
                model='gemini-2.5-flash',
                contents=prompt,
                config=types.GenerateContentConfig(
                    response_mime_type="application/json"
                )
            )
            data = json.loads(response.text.strip())
            return {
                "summary": data.get("summary", ""),
                "concerns": data.get("concerns", ""),
                "recommendations": data.get("recommendations", "")
            }
        except Exception as e:
            logger.error(f"Error calling Gemini API for Conversation Summary: {e}")
            return {
                "summary": "Failed to generate AI summary.",
                "concerns": "Unable to extract concerns.",
                "recommendations": "Follow up manually."
            }

gemini_service = GeminiService()
