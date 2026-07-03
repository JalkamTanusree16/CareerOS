from fastapi import APIRouter, Depends, Query, Body, HTTPException
from sqlalchemy.orm import Session
from typing import List, Dict, Any, Optional
from app.database.connection import get_db
from app.models import models
from app.schemas import schemas
from app.auth import jwt_handler

router = APIRouter(tags=["Features Data"])

@router.get("/projects")
def get_projects(db: Session = Depends(get_db), current_user: models.User = Depends(jwt_handler.get_current_user)):
    projects = db.query(models.Project).all()
    beginner = []
    intermediate = []
    advanced = []
    for p in projects:
        proj_data = {
            "id": p.id,
            "title": p.title,
            "difficulty": p.difficulty,
            "stack": p.stack,
            "skills": p.skills,
            "duration": p.duration,
            "impact": p.impact,
            "description": p.description
        }
        if p.difficulty == "Beginner":
            beginner.append(proj_data)
        elif p.difficulty == "Intermediate":
            intermediate.append(proj_data)
        else:
            advanced.append(proj_data)
            
    return {
        "beginner": beginner,
        "intermediate": intermediate,
        "advanced": advanced
    }

@router.get("/roadmap", response_model=List[schemas.RoadmapStepResponse])
def get_roadmap(db: Session = Depends(get_db), current_user: models.User = Depends(jwt_handler.get_current_user)):
    steps = db.query(models.RoadmapStep).filter(models.RoadmapStep.user_id == current_user.id).order_by(models.RoadmapStep.month).all()
    return steps

@router.get("/landing/testimonials", response_model=List[schemas.TestimonialResponse])
def get_testimonials(db: Session = Depends(get_db)):
    return db.query(models.Testimonial).all()

@router.get("/landing/features", response_model=List[schemas.FeatureResponse])
def get_features(db: Session = Depends(get_db)):
    return db.query(models.Feature).all()

@router.post("/predict-career")
def predict_career(
    payload: Dict[str, Any] = Body(...),
    db: Session = Depends(get_db),
    current_user: models.User = Depends(jwt_handler.get_current_user)
):
    skills_input = payload.get("skills", "")
    cgpa = payload.get("cgpa", "8.0")
    certifications = payload.get("certifications", "")
    
    matched_key = "default"
    skills_lower = skills_input.lower()
    
    if "react" in skills_lower:
        matched_key = "React"
    elif "python" in skills_lower or "machine" in skills_lower or "data" in skills_lower:
        matched_key = "Python"
    elif "java" in skills_lower or "spring" in skills_lower:
        matched_key = "Java"

    career_predictions = {
        'React': { 'role': 'Senior Frontend Engineer', 'confidence': 91, 'alt': ['Full Stack Developer', 'React Native Developer', 'UI Architect'], 'demand': 'Very High', 'salary': '₹18-35 LPA' },
        'Python': { 'role': 'Data Scientist', 'confidence': 87, 'alt': ['ML Engineer', 'Backend Developer', 'AI Researcher'], 'demand': 'Extremely High', 'salary': '₹15-40 LPA' },
        'Java': { 'role': 'Backend Engineer', 'confidence': 84, 'alt': ['Android Developer', 'Spring Boot Developer', 'SDE II'], 'demand': 'High', 'salary': '₹12-28 LPA' },
        'default': { 'role': 'Full Stack Developer', 'confidence': 78, 'alt': ['Backend Developer', 'Frontend Engineer', 'DevOps Engineer'], 'demand': 'High', 'salary': '₹10-25 LPA' },
    }
    
    prediction = career_predictions[matched_key]
    cgpa_val = float(cgpa) if cgpa else 8.0
    chart_data = [
        { "subject": "Skills Fit", "A": prediction["confidence"], "B": 90, "fullMark": 100 },
        { "subject": "Project Relevance", "A": 85 if cgpa_val > 8.0 else 70, "B": 80, "fullMark": 100 },
        { "subject": "Certs Alignment", "A": 90 if certifications else 50, "B": 85, "fullMark": 100 },
        { "subject": "Academic Fit", "A": int(cgpa_val * 10), "B": 80, "fullMark": 100 },
        { "subject": "Interest Match", "A": 95, "B": 85, "fullMark": 100 },
    ]

    db.add(models.Activity(
        user_id=current_user.id,
        action="Ran Career Prediction",
        detail=f"Predicted Role: {prediction['role']}",
        icon="brain"
    ))
    db.commit()

    return {
        "prediction": prediction,
        "chartData": chart_data
    }

@router.post("/predict-salary")
def predict_salary(
    payload: Dict[str, Any] = Body(...),
    db: Session = Depends(get_db),
    current_user: models.User = Depends(jwt_handler.get_current_user)
):
    skills = payload.get("skills", "")
    experience = payload.get("experience", "Senior Developer")
    location = payload.get("location", "Bangalore")
    certs = payload.get("certs", "")

    roles = ['Junior Developer', 'Mid Developer', 'Senior Developer', 'Lead Engineer', 'Principal Engineer']
    salary_data = {
        'bangalore': [8, 18, 32, 48, 65],
        'mumbai': [7, 16, 28, 42, 58],
        'hyderabad': [7, 15, 27, 40, 55],
        'remote': [10, 22, 38, 55, 72]
    }
    
    idx = roles.index(experience) if experience in roles else 2
    loc_key = location.lower()
    base_list = salary_data.get(loc_key, salary_data['bangalore'])
    base_val = base_list[idx]
    
    modifier = 0.0
    if "react" in skills.lower(): modifier += 1.5
    if "python" in skills.lower(): modifier += 2.0
    if certs: modifier += 1.0
    
    final_val = base_val + modifier
    predicted = {
        "amount": round(final_val),
        "min": round(final_val * 0.85),
        "max": round(final_val * 1.15),
        "role": experience
    }
    
    comparison = [
        { "name": "Bangalore", "Value": salary_data["bangalore"][idx] },
        { "name": "Hyderabad", "Value": salary_data["hyderabad"][idx] },
        { "name": "Mumbai", "Value": salary_data["mumbai"][idx] },
        { "name": "Remote", "Value": salary_data["remote"][idx] }
    ]

    db.add(models.Activity(
        user_id=current_user.id,
        action="Predicted Salary Range",
        detail=f"{experience}: ₹{round(final_val)} LPA",
        icon="dollar-sign"
    ))
    db.commit()

    return {
        "predicted": predicted,
        "comparison": comparison
    }

@router.post("/resume/analyze")
def analyze_resume(
    payload: Dict[str, Any] = Body(...),
    db: Session = Depends(get_db),
    current_user: models.User = Depends(jwt_handler.get_current_user)
):
    filename = payload.get("filename", "resume.pdf")
    
    result = {
        "score": 84,
        "skills": ["React", "Node.js", "Python", "AWS", "TypeScript", "Docker", "GraphQL"],
        "projects": ["Real-time Collaborative Editor", "Expense Tracker API"],
        "education": "B.Tech in Computer Science (8.4 CGPA)",
        "certs": ["AWS Cloud Practitioner"],
        "gaps": [
            { "type": "Missing Keywords", "desc": "Kubernetes, CI/CD pipelines, Terraform" },
            { "type": "Weak Bullets", "desc": "Action verbs missing in 'Expense Tracker' description" },
            { "type": "Missing Metrics", "desc": "Add quantifiable results (e.g. Optimized speed by 25%)" },
            { "type": "Missing Tech", "desc": "Include database query tools (e.g. Prisma or SQL)" }
        ]
    }
    
    db.add(models.Activity(
        user_id=current_user.id,
        action="Uploaded Resume",
        detail=filename,
        icon="file"
    ))
    db.add(models.Notification(
        user_id=current_user.id,
        type="insight",
        text=f"Resume '{filename}' analyzed successfully! ATS score: 84/100",
        read=False
    ))
    db.commit()
    return result

@router.post("/resume/build")
def build_resume(
    payload: Dict[str, Any] = Body(...),
    db: Session = Depends(get_db),
    current_user: models.User = Depends(jwt_handler.get_current_user)
):
    name = payload.get("name", "")
    role = payload.get("role", "")
    email = payload.get("email", "")
    phone = payload.get("phone", "")
    location = payload.get("location", "")
    skills = payload.get("skills", "")
    bullets = payload.get("bullets", [])
    certs = payload.get("certs", "")
    degree = payload.get("degree", "")
    college = payload.get("college", "")
    cgpa = payload.get("cgpa", "")
    
    score = 0
    
    # Contact info
    if name and role and email and phone and location:
        score += 15
        
    # Skills volume
    skill_list = [s.strip() for s in skills.split(",") if s.strip()]
    if len(skill_list) >= 8:
        score += 15
    elif len(skill_list) >= 4:
        score += 10
        
    # Certifications
    if len(certs.strip()) > 5:
        score += 10
        
    # Education
    if degree and college and cgpa:
        score += 10
        
    # Bullets volume
    if len(bullets) >= 3:
        score += 15
    elif len(bullets) >= 1:
        score += 5
        
    # Bullets keywords and verbs checks
    action_verbs = 0
    metrics_found = 0
    verbs = ['led', 'optimized', 'integrated', 'architected', 'managed', 'configured', 'designed', 'built', 'reduced', 'increased']
    metrics = ['%', 'ms', 'lakh', 'crore', 'average', 'reduction', 'increase', 'seconds', 'hours', '0', '1', '2', '3', '4', '5', '6', '7', '8', '9']
    
    for bullet in bullets:
        lower = bullet.lower()
        if any(w in lower for w in verbs):
            action_verbs += 1
        if any(w in lower for w in metrics):
            metrics_found += 1
            
    if action_verbs >= 3:
        score += 15
    elif action_verbs >= 1:
        score += 10
        
    if metrics_found >= 2:
        score += 20
    elif metrics_found >= 1:
        score += 10
        
    score = min(100, score)
    
    return {
        "score": score,
        "status": "Calculated"
    }

@router.get("/coach/prompts")
def get_coach_prompts():
    return [
        "What skills should I learn to become a Senior Frontend Engineer?",
        "Review my resume and suggest improvements",
        "How do I negotiate my salary offer?",
        "Prepare me for a system design interview",
        "What's the roadmap from junior to senior developer?",
        "Which companies are best for freshers in India?"
    ]

@router.get("/skills/gap")
def get_skill_gap(role: str = Query("Senior Frontend Engineer"), current_skills: str = Query("")):
    # Generate dynamic radar data based on current skills and target role
    target_skills = {
        'Senior Frontend Engineer': {
            'JavaScript': 90, 'React': 85, 'Node.js': 80, 'System Design': 75, 'DSA': 80, 'DevOps': 65
        },
        'Full Stack Developer': {
            'JavaScript': 85, 'React': 80, 'Node.js': 80, 'System Design': 70, 'DSA': 75, 'DevOps': 70
        },
        'Backend Architect': {
            'JavaScript': 60, 'React': 50, 'Node.js': 90, 'System Design': 90, 'DSA': 85, 'DevOps': 80
        },
        'Data Scientist / ML Engineer': {
            'JavaScript': 40, 'React': 40, 'Node.js': 60, 'System Design': 75, 'DSA': 85, 'Python': 95
        }
    }
    
    selected_target = target_skills.get(role, target_skills['Senior Frontend Engineer'])
    user_skills_list = [s.strip().lower() for s in current_skills.split(",") if s.strip()]
    
    radar_data = []
    high_gaps = []
    medium_gaps = []
    low_gaps = []
    
    for skill, req_val in selected_target.items():
        # calculate user level
        has_skill = any(skill.lower() in us for us in user_skills_list)
        cur_val = req_val - 5 if has_skill else (30 if skill in ["System Design", "DevOps", "DSA"] else 45)
        gap_pct = req_val - cur_val
        
        radar_data.append({
            "skill": skill,
            "current": cur_val,
            "required": req_val
        })
        
        gap_entry = {
            "skill": skill,
            "gap": f"{gap_pct}%",
            "course": f"Advanced {skill} Masterclass"
        }
        
        if gap_pct >= 25:
            high_gaps.append(gap_entry)
        elif gap_pct >= 10:
            medium_gaps.append(gap_entry)
        else:
            low_gaps.append(gap_entry)
            
    return {
        "radarData": radar_data,
        "priorityMatrix": {
            "high": high_gaps,
            "medium": medium_gaps,
            "low": low_gaps
        }
    }

@router.get("/skills/heatmap")
def get_skills_heatmap():
    return [
        { "name": 'React', "size": 420, "salary": '₹18 LPA', "volume": '12,400 postings' },
        { "name": 'Node.js', "size": 310, "salary": '₹15 LPA', "volume": '8,200 postings' },
        { "name": 'TypeScript', "size": 290, "salary": '₹17 LPA', "volume": '9,100 postings' },
        { "name": 'Python (ML)', "size": 270, "salary": '₹20 LPA', "volume": '7,400 postings' },
        { "name": 'System Design', "size": 240, "salary": '₹24 LPA', "volume": '5,100 postings' },
        { "name": 'AWS Cloud', "size": 210, "salary": '₹19 LPA', "volume": '4,800 postings' },
        { "name": 'Go Lang', "size": 160, "salary": '₹22 LPA', "volume": '3,200 postings' },
        { "name": 'Kubernetes', "size": 130, "salary": '₹23 LPA', "volume": '2,500 postings' }
    ]

@router.get("/interview/readiness")
def get_interview_readiness(
    db: Session = Depends(get_db),
    current_user: models.User = Depends(jwt_handler.get_current_user)
):
    candidate = db.query(models.Candidate).filter(models.Candidate.user_id == current_user.id).first()

    skills = candidate.skills if candidate and candidate.skills else []
    num_skills = len(skills)

    # Compute readiness scores dynamically based on candidate profile
    technical = min(90, 50 + num_skills * 3)
    system_design = min(85, 45 + num_skills * 2)
    aptitude = min(95, 60 + (current_user.streak or 0) * 5)
    communication = min(90, 55 + num_skills * 2)

    sections = [
        {"label": "Technical Readiness", "score": technical, "color": "bg-indigo-500"},
        {"label": "System Design Readiness", "score": system_design, "color": "bg-purple-500"},
        {"label": "Aptitude Readiness", "score": aptitude, "color": "bg-cyan-500"},
        {"label": "Communication Readiness", "score": communication, "color": "bg-emerald-500"},
    ]

    # Identify weak areas based on score thresholds
    weak_areas = []
    if technical < 75:
        weak_areas.append({"topic": "Data Structures & Algorithms", "reason": "Strengthen core algorithmic problem-solving skills"})
    if system_design < 70:
        weak_areas.append({"topic": "System Design Fundamentals", "reason": "Practice distributed systems and scalability concepts"})
    if communication < 70:
        weak_areas.append({"topic": "Behavioral Communication", "reason": "Practice structured STAR-method answers for behavioral rounds"})
    if not weak_areas:
        weak_areas.append({"topic": "Advanced Optimization", "reason": "Continue refining edge cases in complex algorithm scenarios"})

    resources = [
        {"title": "System Design Primer (GitHub)", "type": "Open Source Book", "path": "https://github.com/donnemartin/system-design-primer"},
        {"title": "LeetCode Top Interview 150", "type": "Practice List", "path": "https://leetcode.com/studyplan/top-interview-questions/"},
        {"title": "Star Method for Behavioral Questions", "type": "Articles Guide", "path": "https://www.google.com"}
    ]

    # Build a rolling 4-week trend from candidate score
    base_score = candidate.score if candidate and candidate.score else 55
    trend_data = [
        {"week": "Wk 1", "score": max(30, base_score - 15)},
        {"week": "Wk 2", "score": max(35, base_score - 10)},
        {"week": "Wk 3", "score": max(40, base_score - 5)},
        {"week": "Wk 4", "score": base_score},
    ]

    return {
        "sections": sections,
        "weakAreas": weak_areas,
        "resources": resources,
        "trendData": trend_data,
        "interviewScore": communication
    }
