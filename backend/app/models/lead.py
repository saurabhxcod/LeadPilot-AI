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
    source = Column(String, default="Manual")
    status = Column(String, default="New")
    priority = Column(String, default="Medium")
    interest = Column(String, nullable=True)
    notes = Column(String, nullable=True)
    budget = Column(String, nullable=True)
    requirement = Column(String, nullable=True)

    assigned_to_id = Column(Integer, ForeignKey("users.id"), nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    assigned_executive = relationship("User", back_populates="assigned_leads")
    conversations = relationship("Conversation", back_populates="lead", cascade="all, delete-orphan")
    activities = relationship("Activity", back_populates="lead", cascade="all, delete-orphan")
    ai_analysis = relationship("AIAnalysis", back_populates="lead", uselist=False, cascade="all, delete-orphan")
