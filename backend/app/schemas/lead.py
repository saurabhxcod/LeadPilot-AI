from datetime import datetime
from typing import Optional
from pydantic import BaseModel, EmailStr
from app.schemas.user import UserOut
from app.schemas.ai_analysis import AIAnalysisOut

class LeadBase(BaseModel):
    name: str
    phone: str
    email: EmailStr
    source: Optional[str] = "Manual"
    status: Optional[str] = "New"
    priority: Optional[str] = "Medium"
    interest: Optional[str] = None
    notes: Optional[str] = None
    budget: Optional[str] = None
    requirement: Optional[str] = None

class LeadCreate(LeadBase):
    pass

class LeadUpdate(BaseModel):
    name: Optional[str] = None
    phone: Optional[str] = None
    email: Optional[EmailStr] = None
    source: Optional[str] = None
    status: Optional[str] = None
    priority: Optional[str] = None
    interest: Optional[str] = None
    notes: Optional[str] = None
    budget: Optional[str] = None
    requirement: Optional[str] = None
    assigned_to_id: Optional[int] = None

class LeadOut(LeadBase):
    id: int
    assigned_to_id: Optional[int] = None
    created_at: datetime
    updated_at: datetime
    assigned_executive: Optional[UserOut] = None
    ai_analysis: Optional[AIAnalysisOut] = None

    class Config:
        from_attributes = True
