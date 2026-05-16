from datetime import datetime
from pydantic import BaseModel

class NotificationBase(BaseModel):
    title: str
    message: str
    status: str  # "Unread", "Read"

class NotificationCreate(BaseModel):
    user_id: int
    title: str
    message: str

class NotificationUpdate(BaseModel):
    status: str

class NotificationOut(NotificationBase):
    id: int
    user_id: int
    created_at: datetime

    class Config:
        from_attributes = True
