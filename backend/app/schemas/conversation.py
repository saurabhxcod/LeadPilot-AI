from datetime import datetime
from typing import Optional
from pydantic import BaseModel

class ConversationBase(BaseModel):
    message: str
    sender: str  # "Lead", "Executive", "System"
    status: Optional[str] = "Sent"  # "Sent", "Delivered", "Read", "Failed"

class ConversationCreate(ConversationBase):
    lead_id: int

class ConversationOut(ConversationBase):
    id: int
    lead_id: int
    timestamp: datetime

    class Config:
        from_attributes = True
