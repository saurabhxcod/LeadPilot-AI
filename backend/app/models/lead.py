from datetime import datetime
from sqlalchemy import Column, Integer, String, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from app.core.database import Base

class Lead(Base):
    __tablename__ = "leads"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    phone = Column(String, nullable=False)
    email = Column(String, nullable=False)
<<<<<<< HEAD
    source = Column(String, default="Manual")
    status = Column(String, default="New")
    priority = Column(String, default="Medium")
=======
    source = Column(String, default="Manual")  # Website, Google Form, WhatsApp, Facebook Ads, Manual
    status = Column(String, default="New")  # New, Contacted, Follow-Up Scheduled, Interested, Qualified, Converted, Lost
    priority = Column(String, default="Medium")  # High, Medium, Low
    
    # Business details
>>>>>>> origin/main
    interest = Column(String, nullable=True)
    notes = Column(String, nullable=True)
    budget = Column(String, nullable=True)
    requirement = Column(String, nullable=True)
<<<<<<< HEAD

=======
    
>>>>>>> origin/main
    assigned_to_id = Column(Integer, ForeignKey("users.id"), nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

<<<<<<< HEAD
=======
    # Relationships
>>>>>>> origin/main
    assigned_executive = relationship("User", back_populates="assigned_leads")
    conversations = relationship("Conversation", back_populates="lead", cascade="all, delete-orphan")
    activities = relationship("Activity", back_populates="lead", cascade="all, delete-orphan")
    ai_analysis = relationship("AIAnalysis", back_populates="lead", uselist=False, cascade="all, delete-orphan")
