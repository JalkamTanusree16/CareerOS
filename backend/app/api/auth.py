from datetime import timedelta
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.database.connection import get_db
from app.models import models
from app.schemas import schemas
from app.auth import jwt_handler

router = APIRouter(prefix="/auth", tags=["Authentication"])

@router.post("/register", response_model=schemas.Token)
def register(user_data: schemas.UserRegister, db: Session = Depends(get_db)):
    db_user = db.query(models.User).filter(models.User.email == user_data.email).first()
    if db_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    hashed_pwd = jwt_handler.get_password_hash(user_data.password)
    new_user = models.User(
        name=user_data.name,
        email=user_data.email,
        password_hash=hashed_pwd,
        xp=3420,
        next_level_xp=5000,
        streak=14,
        level="Rising Star"
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    # Initialize Candidate profile linked to the User
    new_candidate = models.Candidate(
        user_id=new_user.id,
        name=new_user.name,
        headline="Full Stack Developer",
        experience="2-4 years",
        skills=["React", "Node.js", "Python", "MongoDB", "TypeScript", "AWS", "Docker", "GraphQL"],
        location="Bangalore",
        resume_url="",
        github="github.com",
        linkedin="linkedin.com",
        score=82,
        degree="B.Tech Computer Science",
        college="IIT Bombay",
        cgpa=8.4,
        education_year="2024",
        certifications=["AWS Cloud Practitioner", "Meta Frontend Developer"]
    )
    db.add(new_candidate)
    
    # Initialize default learning parameters
    weekly_data = [
        {"day": "Mon", "hours": 2.0},
        {"day": "Tue", "hours": 3.5},
        {"day": "Wed", "hours": 1.0},
        {"day": "Thu", "hours": 4.0},
        {"day": "Fri", "hours": 2.5},
        {"day": "Sat", "hours": 5.0},
        {"day": "Sun", "hours": 1.5}
    ]
    for w in weekly_data:
        db.add(models.WeeklyLearning(user_id=new_user.id, day=w["day"], hours=w["hours"]))

    growth_data = [
        {"month": "Jan", "score": 45},
        {"month": "Feb", "score": 52},
        {"month": "Mar", "score": 58},
        {"month": "Apr", "score": 65},
        {"month": "May", "score": 71},
        {"month": "Jun", "score": 78},
        {"month": "Jul", "score": 82}
    ]
    for g in growth_data:
        db.add(models.SkillGrowth(user_id=new_user.id, month=g["month"], score=g["score"]))

    progress_data = [
        {"month": "Jan", "skills": 6, "projects": 2, "certs": 0},
        {"month": "Feb", "skills": 7, "projects": 3, "certs": 1},
        {"month": "Mar", "skills": 8, "projects": 3, "certs": 1},
        {"month": "Apr", "skills": 10, "projects": 4, "certs": 1},
        {"month": "May", "skills": 11, "projects": 5, "certs": 2},
        {"month": "Jun", "skills": 13, "projects": 6, "certs": 2}
    ]
    for p in progress_data:
        db.add(models.CareerProgress(user_id=new_user.id, month=p["month"], skills=p["skills"], projects=p["projects"], certs=p["certs"]))

    # Initialize Ranking
    db.commit() # save candidate to get candidate.id
    db.refresh(new_candidate)
    
    ranking = models.Ranking(
        candidate_id=new_candidate.id,
        overall_score=78,
        skill_score=80,
        experience_score=70,
        education_score=85,
        communication_score=71
    )
    db.add(ranking)

    # Initialize notifications & activities
    act = models.Activity(
        user_id=new_user.id,
        action="User Registration",
        detail=f"Registered and logged in as {new_user.name}",
        time="Just now",
        icon="zap"
    )
    notif = models.Notification(
        user_id=new_user.id,
        type="achievement",
        text=f"Welcome to CareerOS, {new_user.name}! 🚀",
        time="Just now",
        read=False
    )
    db.add(act)
    db.add(notif)
    db.commit()

    access_token = jwt_handler.create_access_token(data={"sub": new_user.email})
    return {"access_token": access_token, "token_type": "bearer"}

@router.post("/login", response_model=schemas.Token)
def login(login_data: schemas.UserLogin, db: Session = Depends(get_db)):
    user = db.query(models.User).filter(models.User.email == login_data.email).first()
    if not user or not jwt_handler.verify_password(login_data.password, user.password_hash):
        raise HTTPException(status_code=400, detail="Incorrect email or password")
    
    # Log login activity
    act = models.Activity(
        user_id=user.id,
        action="User Login",
        detail=f"Logged in as {user.name}",
        time="Just now",
        icon="zap"
    )
    db.add(act)
    db.commit()

    access_token = jwt_handler.create_access_token(data={"sub": user.email})
    return {"access_token": access_token, "token_type": "bearer"}

@router.get("/me")
def get_me(current_user: models.User = Depends(jwt_handler.get_current_user), db: Session = Depends(get_db)):
    candidate = db.query(models.Candidate).filter(models.Candidate.user_id == current_user.id).first()
    
    notifications = db.query(models.Notification).filter(models.Notification.user_id == current_user.id).order_by(models.Notification.created_at.desc()).all()
    activities = db.query(models.Activity).filter(models.Activity.user_id == current_user.id).order_by(models.Activity.created_at.desc()).all()

    return {
        "user": {
            "id": current_user.id,
            "name": current_user.name,
            "email": current_user.email,
            "role": current_user.role,
            "created_at": current_user.created_at,
            "xp": current_user.xp,
            "next_level_xp": current_user.next_level_xp,
            "streak": current_user.streak,
            "level": current_user.level
        },
        "candidate": {
            "id": candidate.id,
            "user_id": candidate.user_id,
            "name": candidate.name,
            "headline": candidate.headline,
            "experience": candidate.experience,
            "skills": candidate.skills,
            "location": candidate.location,
            "resume_url": candidate.resume_url,
            "github": candidate.github,
            "linkedin": candidate.linkedin,
            "score": candidate.score,
            "degree": candidate.degree,
            "college": candidate.college,
            "cgpa": candidate.cgpa,
            "education_year": candidate.education_year,
            "certifications": candidate.certifications
        } if candidate else None,
        "notifications": [
            {
                "id": n.id,
                "user_id": n.user_id,
                "type": n.type,
                "text": n.text,
                "time": n.time,
                "read": n.read,
                "created_at": n.created_at
            } for n in notifications
        ],
        "activities": [
            {
                "id": a.id,
                "user_id": a.user_id,
                "action": a.action,
                "detail": a.detail,
                "time": a.time,
                "icon": a.icon,
                "created_at": a.created_at
            } for a in activities
        ]
    }
