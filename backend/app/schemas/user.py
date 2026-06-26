from typing import Optional
from pydantic import BaseModel, EmailStr

class UserBase(BaseModel):
    name: str
    email: EmailStr

class UserCreate(UserBase):
    password: str
    role: Optional[str] = "Sales Executive"  # "Admin" or "Sales Executive"

<<<<<<< HEAD
class UserInvite(UserBase):
    """Used by Admins when creating team members — password is optional (defaults to TempPass123!)."""
    password: Optional[str] = None
    role: Optional[str] = "Sales Executive"

=======
>>>>>>> origin/main
class UserUpdate(BaseModel):
    name: Optional[str] = None
    password: Optional[str] = None
    role: Optional[str] = None

class UserOut(UserBase):
    id: int
    role: str

    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str
    user: UserOut

class TokenPayload(BaseModel):
    sub: Optional[str] = None
