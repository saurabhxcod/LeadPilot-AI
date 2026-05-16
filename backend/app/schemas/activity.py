from datetime import datetime
from pydantic import BaseModel

class ActivityBase(BaseModel):
    action: str

class ActivityCreate(ActivityBase):
    lead_id: int

class ActivityOut(ActivityBase):
    id: int
    lead_id: int
    created_at: datetime

    class Config:
        from_attributes = True
