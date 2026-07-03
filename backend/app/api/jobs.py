from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from typing import List, Optional
from app.database.connection import get_db
from app.models import models
from app.schemas import schemas
from app.auth import jwt_handler

router = APIRouter(tags=["Jobs & Internships"])

@router.get("/jobs", response_model=List[schemas.JobResponse])
def get_jobs(
    role: Optional[str] = Query(None),
    location: Optional[str] = Query(None),
    style: Optional[str] = Query(None),
    min_match: Optional[int] = Query(None),
    db: Session = Depends(get_db),
    current_user: models.User = Depends(jwt_handler.get_current_user)
):
    query = db.query(models.Job)
    
    if role:
        query = query.filter(models.Job.role.like(f"%{role}%"))
    if location:
        query = query.filter(models.Job.location.like(f"%{location}%"))
    if style:
        query = query.filter(models.Job.remote == style)
    if min_match is not None:
        query = query.filter(models.Job.match_score >= min_match)
        
    return query.all()

@router.post("/jobs", response_model=schemas.JobResponse)
def create_job(job_data: schemas.JobCreate, db: Session = Depends(get_db), current_user: models.User = Depends(jwt_handler.get_current_user)):
    new_job = models.Job(
        company=job_data.company,
        logo=job_data.logo,
        logo_color=job_data.logo_color,
        role=job_data.role,
        location=job_data.location,
        type=job_data.type,
        remote=job_data.remote,
        experience=job_data.experience,
        salary=job_data.salary,
        match_score=job_data.match_score,
        posted_days=job_data.posted_days,
        tags=job_data.tags,
        missing_skills=job_data.missing_skills,
        strengths=job_data.strengths,
        description=job_data.description,
        responsibilities=job_data.responsibilities,
        required_skills=job_data.required_skills
    )
    db.add(new_job)
    db.commit()
    db.refresh(new_job)
    return new_job

@router.put("/jobs/{job_id}", response_model=schemas.JobResponse)
def update_job(job_id: int, job_data: schemas.JobCreate, db: Session = Depends(get_db), current_user: models.User = Depends(jwt_handler.get_current_user)):
    job = db.query(models.Job).filter(models.Job.id == job_id).first()
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")
        
    for key, value in job_data.dict().items():
        setattr(job, key, value)
        
    db.commit()
    db.refresh(job)
    return job

@router.delete("/jobs/{job_id}")
def delete_job(job_id: int, db: Session = Depends(get_db), current_user: models.User = Depends(jwt_handler.get_current_user)):
    job = db.query(models.Job).filter(models.Job.id == job_id).first()
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")
        
    db.delete(job)
    db.commit()
    return {"message": "Job deleted successfully"}

# Internships endpoints
@router.get("/internships", response_model=List[schemas.InternshipResponse])
def get_internships(
    domain: Optional[str] = Query(None),
    remote: Optional[bool] = Query(None),
    paid: Optional[bool] = Query(None),
    db: Session = Depends(get_db),
    current_user: models.User = Depends(jwt_handler.get_current_user)
):
    query = db.query(models.Internship)
    
    if domain:
        query = query.filter(models.Internship.domain == domain)
    if remote is not None:
        query = query.filter(models.Internship.remote == remote)
    if paid is not None:
        query = query.filter(models.Internship.paid == paid)
        
    return query.all()
