from datetime import timedelta
from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.orm import Session
from app.core import security
from app.core.config import settings
from app.core.database import get_db
from app.models.user import User
<<<<<<< HEAD
from app.schemas.user import UserCreate, UserInvite, UserOut, Token, UserUpdate
=======
from app.schemas.user import UserCreate, UserOut, Token, UserUpdate
>>>>>>> origin/main
from app.api import deps

router = APIRouter()

@router.post("/signup", response_model=UserOut, status_code=status.HTTP_201_CREATED)
def signup(user_in: UserCreate, db: Session = Depends(get_db)):
<<<<<<< HEAD
=======
    """
    Registers a new user. The first user to register becomes the Admin.
    """
>>>>>>> origin/main
    existing_user = db.query(User).filter(User.email == user_in.email).first()
    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="A user with this email already exists."
        )
<<<<<<< HEAD

    hashed_password = security.get_password_hash(user_in.password)

    user_count = db.query(User).count()
    role = "Admin" if user_count == 0 else user_in.role

=======
        
    hashed_password = security.get_password_hash(user_in.password)
    
    # Auto-assign Admin role to the first user
    user_count = db.query(User).count()
    role = "Admin" if user_count == 0 else user_in.role
    
>>>>>>> origin/main
    user = User(
        name=user_in.name,
        email=user_in.email,
        password=hashed_password,
        role=role
    )
    db.add(user)
    db.commit()
    db.refresh(user)
    return user

@router.post("/login", response_model=Token)
def login(
    db: Session = Depends(get_db),
    form_data: OAuth2PasswordRequestForm = Depends()
):
<<<<<<< HEAD
=======
    """
    OAuth2 compatible token login, retrieve access token.
    """
>>>>>>> origin/main
    user = db.query(User).filter(User.email == form_data.username).first()
    if not user or not security.verify_password(form_data.password, user.password):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Incorrect email or password"
        )
<<<<<<< HEAD

=======
        
>>>>>>> origin/main
    access_token_expires = timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = security.create_access_token(
        subject=user.id, expires_delta=access_token_expires
    )
<<<<<<< HEAD

=======
    
>>>>>>> origin/main
    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user": user
    }

@router.get("/me", response_model=UserOut)
<<<<<<< HEAD
def read_user_me(current_user: User = Depends(deps.get_current_user)):
=======
def read_user_me(
    current_user: User = Depends(deps.get_current_user)
):
    """
    Get current logged-in user profile.
    """
>>>>>>> origin/main
    return current_user

@router.put("/me", response_model=UserOut)
def update_user_me(
    user_in: UserUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(deps.get_current_user)
):
<<<<<<< HEAD
=======
    """
    Update profile data for current user.
    """
>>>>>>> origin/main
    if user_in.name is not None:
        current_user.name = user_in.name
    if user_in.password is not None:
        current_user.password = security.get_password_hash(user_in.password)
    if user_in.role is not None and current_user.role == "Admin":
        current_user.role = user_in.role
<<<<<<< HEAD

=======
        
>>>>>>> origin/main
    db.add(current_user)
    db.commit()
    db.refresh(current_user)
    return current_user

<<<<<<< HEAD
@router.get("/users", response_model=list[UserOut])
=======
@router.get("/users", response_model=List[UserOut])
>>>>>>> origin/main
def read_all_users(
    db: Session = Depends(get_db),
    current_user: User = Depends(deps.get_current_user)
):
<<<<<<< HEAD
    if current_user.role == "Admin":
        return db.query(User).all()
    return [current_user]

@router.post("/users", response_model=UserOut, status_code=status.HTTP_201_CREATED)
def admin_create_user(
    user_in: UserInvite,
    db: Session = Depends(get_db),
    current_user: User = Depends(deps.get_current_active_admin)
):
    existing = db.query(User).filter(User.email == user_in.email).first()
    if existing:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="A user with this email already exists."
        )
    hashed_password = security.get_password_hash(user_in.password or "TempPass123!")
    user = User(
        name=user_in.name,
        email=user_in.email,
        password=hashed_password,
        role=user_in.role or "Sales Executive"
    )
    db.add(user)
    db.commit()
    db.refresh(user)
    return user
=======
    """
    Get all users in the system (for lead assignments).
    """
    return db.query(User).all()
>>>>>>> origin/main
