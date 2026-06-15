from datetime import datetime
from typing import Optional
from pydantic import BaseModel

class AIAnalysisBase(BaseModel):
    score: int
    sentiment: str  # "Positive", "Neutral", "Negative"
    summary: Optional[str] = None
    recommendations: Optional[str] = None

class AIAnalysisCreate(AIAnalysisBase):
    lead_id: int

class AIAnalysisOut(AIAnalysisBase):
    id: int
    lead_id: int
    updated_at: datetime

    class Config:
        from_attributes = True
