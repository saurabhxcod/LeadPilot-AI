import json
import os
import logging
from typing import List, Dict, Any, Optional
from google.oauth2 import service_account
from googleapiclient.discovery import build
from app.core.config import settings

logger = logging.getLogger(__name__)

class SheetsService:
    def __init__(self):
        self.spreadsheet_id = settings.GOOGLE_SHEETS_SPREADSHEET_ID
        self.credentials_json = settings.GOOGLE_SHEETS_SERVICE_ACCOUNT_INFO
        self.simulation = True
        self.client = None
        
        # Local file path for sheets simulation
        self.sim_file_path = os.path.join(
            os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))),
            "simulated_sheets.json"
        )
        
        if self.spreadsheet_id and self.credentials_json:
            try:
                creds_dict = json.loads(self.credentials_json)
                creds = service_account.Credentials.from_service_account_info(
                    creds_dict,
                    scopes=['https://www.googleapis.com/auth/spreadsheets']
                )
                self.client = build('sheets', 'v4', credentials=creds)
                self.simulation = False
                logger.info("Google Sheets API initialized in Production Mode.")
            except Exception as e:
                logger.error(f"Failed to initialize Google Sheets API: {e}. Falling back to simulation.")
                self.simulation = True
        else:
            self.simulation = True
            logger.warning("Google Sheets credentials or Spreadsheet ID missing. Running in Simulation Mode.")
            
        # Initialize simulated file if it does not exist
        if self.simulation and not os.path.exists(self.sim_file_path):
            self._write_sim_file([
                {
                    "row_index": 1,
                    "Name": "Aarav Sharma",
                    "Phone Number": "+919876543210",
                    "Email": "aarav.sharma@gmail.com",
                    "City": "Mumbai",
                    "Interest": "BTech CS",
                    "Message": "I want admission details for computer science and placement packages.",
                    "Status": "New",
                    "Score": "",
                    "Priority": ""
                },
                {
                    "row_index": 2,
                    "Name": "Priya Nair",
                    "Phone Number": "+918765432109",
                    "Email": "priya.nair@yahoo.com",
                    "City": "Bangalore",
                    "Interest": "MBA Marketing",
                    "Message": "What is the fee structure for MBA in Marketing? Do you provide executive weekend batches?",
                    "Status": "New",
                    "Score": "",
                    "Priority": ""
                }
            ])

    def _read_sim_file(self) -> List[Dict[str, Any]]:
        try:
            with open(self.sim_file_path, 'r') as f:
                return json.load(f)
        except Exception:
            return []

    def _write_sim_file(self, data: List[Dict[str, Any]]):
        try:
            with open(self.sim_file_path, 'w') as f:
                json.dump(data, f, indent=4)
        except Exception as e:
            logger.error(f"Failed to write simulated sheets file: {e}")

    def sync_lead_to_sheet(self, lead_id: int, lead_data: Dict[str, Any]) -> bool:
        """
        Updates an existing lead or appends a new one to Google Sheets.
        """
        if self.simulation:
            rows = self._read_sim_file()
            # Find if lead exists in simulated sheet by Email/Phone/ID
            found = False
            for row in rows:
                if row.get("Email") == lead_data.get("email") or row.get("Phone Number") == lead_data.get("phone"):
                    row["Status"] = lead_data.get("status", row.get("Status"))
                    row["Score"] = lead_data.get("score", row.get("Score"))
                    row["Priority"] = lead_data.get("priority", row.get("Priority"))
                    row["Interest"] = lead_data.get("interest", row.get("Interest"))
                    row["Message"] = lead_data.get("requirement", row.get("Message"))
                    found = True
                    break
            
            if not found:
                new_row = {
                    "row_index": len(rows) + 1,
                    "Name": lead_data.get("name"),
                    "Phone Number": lead_data.get("phone"),
                    "Email": lead_data.get("email"),
                    "City": lead_data.get("city", ""),
                    "Interest": lead_data.get("interest", ""),
                    "Message": lead_data.get("requirement", ""),
                    "Status": lead_data.get("status", "New"),
                    "Score": lead_data.get("score", ""),
                    "Priority": lead_data.get("priority", "")
                }
                rows.append(new_row)
            
            self._write_sim_file(rows)
            logger.info(f"[Simulated Sheets Sync] Synced lead {lead_data.get('name')} (ID: {lead_id}) to simulated sheet.")
            return True

        # Production Mode
        try:
            sheet = self.client.spreadsheets()
            # 1. Check if lead already exists in sheet to update.
            # For simplicity, we search the sheet by Email.
            result = sheet.values().get(
                spreadsheetId=self.spreadsheet_id,
                range="Sheet1!A:J"
            ).execute()
            rows = result.get('values', [])
            
            headers = rows[0] if rows else []
            email_idx = headers.index("Email") if "Email" in headers else -1
            
            found_row_idx = -1
            if email_idx != -1:
                for idx, row in enumerate(rows[1:], start=2):
                    if len(row) > email_idx and row[email_idx] == lead_data.get("email"):
                        found_row_idx = idx
                        break
            
            values = [
                [
                    lead_data.get("name"),
                    lead_data.get("phone"),
                    lead_data.get("email"),
                    lead_data.get("city", ""),
                    lead_data.get("interest", ""),
                    lead_data.get("requirement", ""),
                    lead_data.get("status", "New"),
                    str(lead_data.get("score", "")),
                    lead_data.get("priority", "")
                ]
            ]
            
            if found_row_idx != -1:
                # Update row
                sheet.values().update(
                    spreadsheetId=self.spreadsheet_id,
                    range=f"Sheet1!A{found_row_idx}:I{found_row_idx}",
                    valueInputOption="RAW",
                    body={"values": values}
                ).execute()
                logger.info(f"Updated row {found_row_idx} in Google Sheet for lead {lead_data.get('email')}")
            else:
                # Append row
                sheet.values().append(
                    spreadsheetId=self.spreadsheet_id,
                    range="Sheet1!A:I",
                    valueInputOption="RAW",
                    body={"values": values}
                ).execute()
                logger.info(f"Appended new row to Google Sheet for lead {lead_data.get('email')}")
            
            return True
        except Exception as e:
            logger.error(f"Google Sheets Sync failed: {e}")
            return False

    def import_leads_from_sheet(self) -> List[Dict[str, Any]]:
        """
        Fetches all leads from Google Sheets, returns a list of lead dicts.
        """
        imported_leads = []
        if self.simulation:
            # Return any rows that we flag as 'New' or need syncing
            rows = self._read_sim_file()
            # Clear or return simulated inputs
            return [
                {
                    "name": r["Name"],
                    "phone": r["Phone Number"],
                    "email": r["Email"],
                    "city": r.get("City", ""),
                    "interest": r.get("Interest", ""),
                    "requirement": r.get("Message", ""),
                    "source": "Google Form",
                    "status": r.get("Status", "New")
                }
                for r in rows
            ]

        # Production Mode
        try:
            sheet = self.client.spreadsheets()
            result = sheet.values().get(
                spreadsheetId=self.spreadsheet_id,
                range="Sheet1!A:F"  # Fetch Name, Phone, Email, City, Interest, Message
            ).execute()
            rows = result.get('values', [])
            
            if not rows or len(rows) < 2:
                return []
                
            headers = [h.strip().lower() for h in rows[0]]
            
            # Map headers to indices
            idx_map = {
                "name": headers.index("name") if "name" in headers else 0,
                "phone": headers.index("phone number") if "phone number" in headers else (headers.index("phone") if "phone" in headers else 1),
                "email": headers.index("email") if "email" in headers else 2,
                "city": headers.index("city") if "city" in headers else 3,
                "interest": headers.index("interest") if "interest" in headers else 4,
                "requirement": headers.index("message") if "message" in headers else (headers.index("requirement") if "requirement" in headers else 5),
            }

            for row in rows[1:]:
                # Ensure row has enough elements
                while len(row) < 6:
                    row.append("")
                
                imported_leads.append({
                    "name": row[idx_map["name"]],
                    "phone": row[idx_map["phone"]],
                    "email": row[idx_map["email"]],
                    "city": row[idx_map["city"]],
                    "interest": row[idx_map["interest"]],
                    "requirement": row[idx_map["requirement"]],
                    "source": "Google Form",
                    "status": "New"
                })
                
            return imported_leads
        except Exception as e:
            logger.error(f"Google Sheets Import failed: {e}")
            return []

sheets_service = SheetsService()
