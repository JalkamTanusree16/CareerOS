from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from sqlalchemy import or_
from typing import List, Optional
from app.database.connection import get_db
from app.models import models
from app.schemas import schemas
from app.auth import jwt_handler

router = APIRouter(prefix="/candidates", tags=["Candidates"])

@router.get("", response_model=List[schemas.CandidateResponse])
def get_candidates(
    search: Optional[str] = Query(None),
    location: Optional[str] = Query(None),
    skills: Optional[str] = Query(None),
    db: Session = Depends(get_db),
    current_user: models.User = Depends(jwt_handler.get_current_user)
):
    query = db.query(models.Candidate)
    if search:
        search_filter = f"%{search}%"
        query = query.filter(
            or_(
                models.Candidate.name.like(search_filter),
                models.Candidate.headline.like(search_filter),
                models.Candidate.college.like(search_filter)
            )
        )
    if location:
        query = query.filter(models.Candidate.location.like(f"%{location}%"))
        
    candidates = query.all()
    
    if skills:
        skill_list = [s.strip().lower() for s in skills.split(",")]
        filtered = []
        for c in candidates:
            c_skills = [s.lower() for s in (c.skills or [])]
            if any(s in c_skills for s in skill_list):
                filtered.append(c)
        return filtered

    return candidates

@router.post("", response_model=schemas.CandidateResponse)
def create_candidate(candidate_data: schemas.CandidateCreate, db: Session = Depends(get_db), current_user: models.User = Depends(jwt_handler.get_current_user)):
    existing = db.query(models.Candidate).filter(models.Candidate.user_id == current_user.id).first()
    if existing:
        raise HTTPException(status_code=400, detail="Candidate profile already exists for this user")

    new_candidate = models.Candidate(
        user_id=current_user.id,
        name=candidate_data.name,
        headline=candidate_data.headline,
        experience=candidate_data.experience,
        skills=candidate_data.skills,
        location=candidate_data.location,
        resume_url=candidate_data.resume_url,
        github=candidate_data.github,
        linkedin=candidate_data.linkedin,
        score=candidate_data.score,
        degree=candidate_data.degree,
        college=candidate_data.college,
        cgpa=candidate_data.cgpa,
        education_year=candidate_data.education_year,
        certifications=candidate_data.certifications
    )
    db.add(new_candidate)
    db.commit()
    db.refresh(new_candidate)
    return new_candidate

@router.put("/{candidate_id}", response_model=schemas.CandidateResponse)
def update_candidate(candidate_id: int, candidate_data: schemas.CandidateUpdate, db: Session = Depends(get_db), current_user: models.User = Depends(jwt_handler.get_current_user)):
    candidate = db.query(models.Candidate).filter(models.Candidate.id == candidate_id).first()
    if not candidate:
        raise HTTPException(status_code=404, detail="Candidate profile not found")
        
    if candidate.user_id != current_user.id and current_user.role != "admin":
        raise HTTPException(status_code=403, detail="Forbidden")

    for key, value in candidate_data.dict(exclude_unset=True).items():
        setattr(candidate, key, value)
        
    db.commit()
    db.refresh(candidate)
    return candidate

@router.delete("/{candidate_id}")
def delete_candidate(candidate_id: int, db: Session = Depends(get_db), current_user: models.User = Depends(jwt_handler.get_current_user)):
    candidate = db.query(models.Candidate).filter(models.Candidate.id == candidate_id).first()
    if not candidate:
        raise HTTPException(status_code=404, detail="Candidate profile not found")
        
    if candidate.user_id != current_user.id and current_user.role != "admin":
        raise HTTPException(status_code=403, detail="Forbidden")

    db.delete(candidate)
    db.commit()
    return {"message": "Candidate profile deleted successfully"}
