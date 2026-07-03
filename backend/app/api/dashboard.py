from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func
from app.database.connection import get_db
from app.models import models
from app.auth import jwt_handler

router = APIRouter(prefix="/dashboard", tags=["Dashboard"])

@router.get("")
def get_dashboard(db: Session = Depends(get_db), current_user: models.User = Depends(jwt_handler.get_current_user)):
    total_users = db.query(models.User).count()
    total_candidates = db.query(models.Candidate).count()
    total_jobs = db.query(models.Job).count()
    
    avg_score_res = db.query(func.avg(models.Candidate.score)).scalar()
    avg_score = float(avg_score_res) if avg_score_res is not None else 0.0

    weekly_learning = db.query(models.WeeklyLearning).filter(models.WeeklyLearning.user_id == current_user.id).all()
    weekly_learning_list = [{"day": w.day, "hours": w.hours} for w in weekly_learning]

    skill_growth = db.query(models.SkillGrowth).filter(models.SkillGrowth.user_id == current_user.id).all()
    skill_growth_list = [{"month": g.month, "score": g.score} for g in skill_growth]

    career_progress = db.query(models.CareerProgress).filter(models.CareerProgress.user_id == current_user.id).all()
    career_progress_list = [{"month": p.month, "skills": p.skills, "projects": p.projects, "certs": p.certs} for p in career_progress]

    strong_matches = db.query(models.Job).filter(models.Job.match_score >= 85).count()
    good_matches = db.query(models.Job).filter(models.Job.match_score >= 70, models.Job.match_score < 85).count()
    partial_matches = db.query(models.Job).filter(models.Job.match_score < 70).count()
    
    total_matches = strong_matches + good_matches + partial_matches
    if total_matches > 0:
        job_match_data = [
            {"name": "Strong Match", "value": int((strong_matches / total_matches) * 100), "color": "#6366f1"},
            {"name": "Good Match", "value": int((good_matches / total_matches) * 100), "color": "#06b6d4"},
            {"name": "Partial Match", "value": int((partial_matches / total_matches) * 100), "color": "#8b5cf6"}
        ]
    else:
        job_match_data = [
            {"name": "Strong Match", "value": 35, "color": "#6366f1"},
            {"name": "Good Match", "value": 40, "color": "#06b6d4"},
            {"name": "Partial Match", "value": 25, "color": "#8b5cf6"}
        ]

    return {
        "totalUsers": total_users,
        "totalCandidates": total_candidates,
        "totalJobs": total_jobs,
        "averageScore": round(avg_score, 1),
        "activeUsers": db.query(models.User).filter(models.User.streak > 0).count(),
        "weeklyGrowth": 8.4,
        "monthlyGrowth": 15.2,
        "weeklyLearning": weekly_learning_list,
        "skillGrowth": skill_growth_list,
        "careerProgress": career_progress_list,
        "jobMatch": job_match_data
    }
