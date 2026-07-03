from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from app.database.connection import get_db
from app.models import models
from app.schemas import schemas
from app.auth import jwt_handler

router = APIRouter(prefix="/applications", tags=["Applications"])

@router.get("", response_model=List[schemas.ApplicationResponse])
def get_applications(db: Session = Depends(get_db), current_user: models.User = Depends(jwt_handler.get_current_user)):
    candidate = db.query(models.Candidate).filter(models.Candidate.user_id == current_user.id).first()
    if not candidate:
        raise HTTPException(status_code=404, detail="Candidate profile not found")
        
    return db.query(models.Application).filter(models.Application.candidate_id == candidate.id).all()

@router.post("", response_model=schemas.ApplicationResponse)
def create_application(app_data: schemas.ApplicationCreate, db: Session = Depends(get_db), current_user: models.User = Depends(jwt_handler.get_current_user)):
    candidate = db.query(models.Candidate).filter(models.Candidate.user_id == current_user.id).first()
    if not candidate:
        raise HTTPException(status_code=404, detail="Candidate profile not found")
        
    job = db.query(models.Job).filter(models.Job.id == app_data.job_id).first()
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")

    existing = db.query(models.Application).filter(
        models.Application.candidate_id == candidate.id,
        models.Application.job_id == app_data.job_id
    ).first()
    if existing:
        raise HTTPException(status_code=400, detail="Already applied to this job")
        
    new_app = models.Application(
        candidate_id=candidate.id,
        job_id=app_data.job_id,
        status="Applied"
    )
    db.add(new_app)
    
    act = models.Activity(
        user_id=current_user.id,
        action="Applied to job",
        detail=f"{job.role} @ {job.company}",
        time="Just now",
        icon="briefcase"
    )
    notif = models.Notification(
        user_id=current_user.id,
        type="match",
        text=f"Applied successfully to {job.role} @ {job.company}",
        time="Just now",
        read=False
    )
    db.add(act)
    db.add(notif)
    
    db.commit()
    db.refresh(new_app)
    return new_app
