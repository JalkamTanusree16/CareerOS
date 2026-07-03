from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from sqlalchemy import desc, asc
from typing import List, Optional
from app.database.connection import get_db
from app.models import models
from app.schemas import schemas
from app.auth import jwt_handler

router = APIRouter(tags=["Rankings & Leaderboard"])

@router.get("/rankings", response_model=List[schemas.RankingResponse])
def get_rankings(db: Session = Depends(get_db), current_user: models.User = Depends(jwt_handler.get_current_user)):
    return db.query(models.Ranking).all()

@router.post("/rankings", response_model=schemas.RankingResponse)
def create_ranking(ranking_data: schemas.RankingCreate, db: Session = Depends(get_db), current_user: models.User = Depends(jwt_handler.get_current_user)):
    new_ranking = models.Ranking(
        candidate_id=ranking_data.candidate_id,
        overall_score=ranking_data.overall_score,
        skill_score=ranking_data.skill_score,
        experience_score=ranking_data.experience_score,
        education_score=ranking_data.education_score,
        communication_score=ranking_data.communication_score
    )
    db.add(new_ranking)
    db.commit()
    db.refresh(new_ranking)
    return new_ranking

@router.get("/leaderboard")
def get_leaderboard(
    sort: Optional[str] = Query("score"),
    page: Optional[int] = Query(1),
    limit: Optional[int] = Query(10),
    location: Optional[str] = Query(None),
    role: Optional[str] = Query(None),
    search: Optional[str] = Query(None),
    db: Session = Depends(get_db),
    current_user: models.User = Depends(jwt_handler.get_current_user)
):
    query = db.query(models.Candidate)
    
    if location:
        query = query.filter(models.Candidate.location.like(f"%{location}%"))
        
    if role:
        query = query.filter(models.Candidate.headline.like(f"%{role}%"))
        
    if search:
        query = query.filter(models.Candidate.name.like(f"%{search}%"))

    if sort == "name":
        query = query.order_by(asc(models.Candidate.name))
    else:
        query = query.order_by(desc(models.Candidate.score))

    total_count = query.count()

    offset = (page - 1) * limit
    candidates = query.offset(offset).limit(limit).all()

    all_sorted = db.query(models.Candidate.id).order_by(desc(models.Candidate.score)).all()
    ranks = {c_id[0]: rank + 1 for rank, c_id in enumerate(all_sorted)}

    leaderboard_entries = []
    for c in candidates:
        badge = ""
        rank_num = ranks.get(c.id, 99)
        if rank_num == 1:
            badge = "🏆"
        elif rank_num == 2:
            badge = "🥈"
        elif rank_num == 3:
            badge = "🥉"
        elif rank_num == 4:
            badge = "⭐"

        is_user = (c.user_id == current_user.id)

        leaderboard_entries.append({
            "rank": rank_num,
            "name": c.name,
            "score": c.score,
            "badge": badge,
            "role": c.headline or "Developer",
            "isUser": is_user,
            "location": c.location
        })

    leaderboard_entries.sort(key=lambda x: x["rank"])

    return {
        "entries": leaderboard_entries,
        "total": total_count,
        "page": page,
        "limit": limit,
        "pages": (total_count + limit - 1) // limit
    }
