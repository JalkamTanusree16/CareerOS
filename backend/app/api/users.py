from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from app.database.connection import get_db
from app.models import models
from app.schemas import schemas
from app.auth import jwt_handler

router = APIRouter(prefix="/users", tags=["Users"])

@router.get("", response_model=List[schemas.UserResponse])
def get_users(db: Session = Depends(get_db), current_user: models.User = Depends(jwt_handler.get_current_user)):
    users = db.query(models.User).all()
    return users

@router.get("/{user_id}", response_model=schemas.UserResponse)
def get_user(user_id: int, db: Session = Depends(get_db), current_user: models.User = Depends(jwt_handler.get_current_user)):
    user = db.query(models.User).filter(models.User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    return user

@router.put("/{user_id}", response_model=schemas.UserResponse)
def update_user(user_id: int, user_data: schemas.UserUpdate, db: Session = Depends(get_db), current_user: models.User = Depends(jwt_handler.get_current_user)):
    user = db.query(models.User).filter(models.User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    if current_user.id != user_id and current_user.role != "admin":
        raise HTTPException(status_code=403, detail="Forbidden")

    for key, value in user_data.dict(exclude_unset=True).items():
        setattr(user, key, value)
    
    db.commit()
    db.refresh(user)
    return user

@router.delete("/{user_id}")
def delete_user(user_id: int, db: Session = Depends(get_db), current_user: models.User = Depends(jwt_handler.get_current_user)):
    user = db.query(models.User).filter(models.User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
        
    if current_user.id != user_id and current_user.role != "admin":
        raise HTTPException(status_code=403, detail="Forbidden")

    db.delete(user)
    db.commit()
    return {"message": "User deleted successfully"}

# Extra notifications & activities APIs
@router.put("/me/notifications/read-all")
def read_all_notifications(db: Session = Depends(get_db), current_user: models.User = Depends(jwt_handler.get_current_user)):
    db.query(models.Notification).filter(models.Notification.user_id == current_user.id).update({"read": True})
    db.commit()
    return {"message": "All notifications marked as read"}

@router.put("/me/notifications/{notif_id}/read")
def read_notification(notif_id: int, db: Session = Depends(get_db), current_user: models.User = Depends(jwt_handler.get_current_user)):
    notif = db.query(models.Notification).filter(models.Notification.id == notif_id, models.Notification.user_id == current_user.id).first()
    if not notif:
        raise HTTPException(status_code=404, detail="Notification not found")
    notif.read = True
    db.commit()
    return {"message": "Notification marked as read"}

@router.post("/me/activities", response_model=schemas.ActivityResponse)
def add_user_activity(activity: schemas.ActivityCreate, db: Session = Depends(get_db), current_user: models.User = Depends(jwt_handler.get_current_user)):
    new_act = models.Activity(
        user_id=current_user.id,
        action=activity.action,
        detail=activity.detail,
        time=activity.time,
        icon=activity.icon
    )
    db.add(new_act)
    db.commit()
    db.refresh(new_act)
    return new_act
