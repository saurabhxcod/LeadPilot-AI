from typing import List
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.api import deps
from app.core.database import get_db
from app.models.user import User
from app.models.notification import Notification
from app.schemas.notification import NotificationOut, NotificationUpdate

router = APIRouter()

@router.get("/", response_model=List[NotificationOut])
def read_notifications(
    db: Session = Depends(get_db),
    current_user: User = Depends(deps.get_current_user)
):
    """
    Get notifications for the logged-in user, sorted by unread and newest first.
    """
    return db.query(Notification).filter(
        Notification.user_id == current_user.id
    ).order_by(
        Notification.status.desc(),  # "Unread" before "Read"
        Notification.created_at.desc()
    ).all()

<<<<<<< HEAD
@router.put("/mark-all-read", response_model=List[NotificationOut])
def mark_all_notifications_as_read(
    db: Session = Depends(get_db),
    current_user: User = Depends(deps.get_current_user)
):
    """
    Mark all unread notifications for the current user as read.
    """
    notifications = db.query(Notification).filter(
        Notification.user_id == current_user.id,
        Notification.status == "Unread"
    ).all()
    
    for notification in notifications:
        notification.status = "Read"
        db.add(notification)
        
    db.commit()
    
    # Return all notifications
    return db.query(Notification).filter(
        Notification.user_id == current_user.id
    ).order_by(Notification.created_at.desc()).all()

=======
>>>>>>> origin/main
@router.put("/{notification_id}", response_model=NotificationOut)
def update_notification(
    notification_id: int,
    notification_in: NotificationUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(deps.get_current_user)
):
    """
    Mark a notification as read/unread.
    """
    notification = db.query(Notification).filter(
        Notification.id == notification_id,
        Notification.user_id == current_user.id
    ).first()
    
    if not notification:
        raise HTTPException(status_code=404, detail="Notification not found")
        
    notification.status = notification_in.status
    db.add(notification)
    db.commit()
    db.refresh(notification)
    return notification
<<<<<<< HEAD
=======

@router.put("/mark-all-read", response_model=List[NotificationOut])
def mark_all_notifications_as_read(
    db: Session = Depends(get_db),
    current_user: User = Depends(deps.get_current_user)
):
    """
    Mark all unread notifications for the current user as read.
    """
    notifications = db.query(Notification).filter(
        Notification.user_id == current_user.id,
        Notification.status == "Unread"
    ).all()
    
    for notification in notifications:
        notification.status = "Read"
        db.add(notification)
        
    db.commit()
    
    # Return all notifications
    return db.query(Notification).filter(
        Notification.user_id == current_user.id
    ).order_by(Notification.created_at.desc()).all()
>>>>>>> origin/main
