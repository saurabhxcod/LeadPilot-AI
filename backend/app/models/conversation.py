from datetime import datetime
from sqlalchemy import Column, Integer, String, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from app.core.database import Base

class Conversation(Base):
    __tablename__ = "conversations"

    id = Column(Integer, primary_key=True, index=True)
    lead_id = Column(Integer, ForeignKey("leads.id"), nullable=False)
    message = Column(String, nullable=False)
    sender = Column(String, nullable=False)  # "Lead", "Executive", "System"
    status = Column(String, default="Sent")  # "Sent", "Delivered", "Read", "Failed"
    timestamp = Column(DateTime, default=datetime.utcnow)

    # Relationships
    lead = relationship("Lead", back_populates="conversations")
