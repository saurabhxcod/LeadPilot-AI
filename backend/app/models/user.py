from sqlalchemy import Column, Integer, String
from sqlalchemy.orm import relationship
from app.core.database import Base

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    email = Column(String, unique=True, index=True, nullable=False)
    password = Column(String, nullable=False)
<<<<<<< HEAD
    role = Column(String, default="Sales Executive")

=======
    role = Column(String, default="Sales Executive")  # "Admin" or "Sales Executive"
    
    # Relationships
>>>>>>> origin/main
    assigned_leads = relationship("Lead", back_populates="assigned_executive")
    notifications = relationship("Notification", back_populates="user")
