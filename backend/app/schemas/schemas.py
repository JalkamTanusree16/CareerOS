from pydantic import BaseModel, EmailStr, Field
from typing import List, Optional, Any
from datetime import datetime

# Token Schemas
class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    email: Optional[str] = None
    user_id: Optional[int] = None

# User Schemas
class UserRegister(BaseModel):
    name: str
    email: EmailStr
    password: str

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class UserUpdate(BaseModel):
    name: Optional[str] = None
    email: Optional[EmailStr] = None
    role: Optional[str] = None
    xp: Optional[int] = None
    next_level_xp: Optional[int] = None
    streak: Optional[int] = None
    level: Optional[str] = None

class UserResponse(BaseModel):
    id: int
    name: str
    email: EmailStr
    role: str
    created_at: datetime
    xp: int
    next_level_xp: int
    streak: int
    level: str

    class Config:
        from_attributes = True

# Candidate Schemas
class CandidateCreate(BaseModel):
    name: str
    headline: Optional[str] = None
    experience: Optional[str] = None
    skills: List[str] = []
    location: Optional[str] = None
    resume_url: Optional[str] = None
    github: Optional[str] = None
    linkedin: Optional[str] = None
    score: int = 0
    degree: Optional[str] = None
    college: Optional[str] = None
    cgpa: Optional[float] = None
    education_year: Optional[str] = None
    certifications: List[str] = []

class CandidateUpdate(BaseModel):
    name: Optional[str] = None
    headline: Optional[str] = None
    experience: Optional[str] = None
    skills: Optional[List[str]] = None
    location: Optional[str] = None
    resume_url: Optional[str] = None
    github: Optional[str] = None
    linkedin: Optional[str] = None
    score: Optional[int] = None
    degree: Optional[str] = None
    college: Optional[str] = None
    cgpa: Optional[float] = None
    education_year: Optional[str] = None
    certifications: Optional[List[str]] = None

class CandidateResponse(BaseModel):
    id: int
    user_id: int
    name: str
    headline: Optional[str] = None
    experience: Optional[str] = None
    skills: Optional[List[str]] = []
    location: Optional[str] = None
    resume_url: Optional[str] = None
    github: Optional[str] = None
    linkedin: Optional[str] = None
    score: int
    degree: Optional[str] = None
    college: Optional[str] = None
    cgpa: Optional[float] = None
    education_year: Optional[str] = None
    certifications: Optional[List[str]] = []

    class Config:
        from_attributes = True

# Ranking Schemas
class RankingCreate(BaseModel):
    candidate_id: int
    overall_score: int
    skill_score: int
    experience_score: int
    education_score: int
    communication_score: int

class RankingResponse(BaseModel):
    id: int
    candidate_id: int
    overall_score: int
    skill_score: int
    experience_score: int
    education_score: int
    communication_score: int
    updated_at: datetime

    class Config:
        from_attributes = True

# Job Schemas
class JobCreate(BaseModel):
    company: str
    logo: Optional[str] = None
    logo_color: Optional[str] = None
    role: str
    location: Optional[str] = None
    type: Optional[str] = None
    remote: Optional[str] = None
    experience: Optional[str] = None
    salary: Optional[str] = None
    match_score: int = 0
    posted_days: int = 0
    tags: List[str] = []
    missing_skills: List[str] = []
    strengths: List[str] = []
    description: Optional[str] = None
    responsibilities: List[str] = []
    required_skills: List[str] = []

class JobResponse(BaseModel):
    id: int
    company: str
    logo: Optional[str] = None
    logo_color: Optional[str] = None
    role: str
    location: Optional[str] = None
    type: Optional[str] = None
    remote: Optional[str] = None
    experience: Optional[str] = None
    salary: Optional[str] = None
    match_score: int
    posted_days: int
    tags: Optional[List[str]] = []
    missing_skills: Optional[List[str]] = []
    strengths: Optional[List[str]] = []
    description: Optional[str] = None
    responsibilities: Optional[List[str]] = []
    required_skills: Optional[List[str]] = []
    created_at: datetime

    class Config:
        from_attributes = True

# Application Schemas
class ApplicationCreate(BaseModel):
    job_id: int

class ApplicationResponse(BaseModel):
    id: int
    candidate_id: int
    job_id: int
    status: str
    applied_date: datetime
    job: JobResponse

    class Config:
        from_attributes = True

# Notification Schemas
class NotificationCreate(BaseModel):
    type: str
    text: str
    time: Optional[str] = "Just now"

class NotificationResponse(BaseModel):
    id: int
    user_id: int
    type: str
    text: str
    time: Optional[str]
    read: bool
    created_at: datetime

    class Config:
        from_attributes = True

# Activity Schemas
class ActivityCreate(BaseModel):
    action: str
    detail: Optional[str] = None
    time: Optional[str] = "Just now"
    icon: Optional[str] = "zap"

class ActivityResponse(BaseModel):
    id: int
    user_id: int
    action: str
    detail: Optional[str]
    time: Optional[str]
    icon: Optional[str]
    created_at: datetime

    class Config:
        from_attributes = True

# Internship Schemas
class InternshipResponse(BaseModel):
    id: int
    company: str
    role: str
    stipend: Optional[str] = None
    duration: Optional[str] = None
    match_score: int
    domain: str
    remote: bool
    paid: bool
    location: Optional[str] = None
    logo: Optional[str] = None
    logo_color: Optional[str] = None
    tags: Optional[List[str]] = []

    class Config:
        from_attributes = True

# Project Schemas
class ProjectResponse(BaseModel):
    id: int
    title: str
    difficulty: str
    stack: Optional[List[str]] = []
    skills: Optional[List[str]] = []
    duration: str
    impact: int
    description: str

    class Config:
        from_attributes = True

# Roadmap Schemas
class RoadmapStepResponse(BaseModel):
    id: int
    month: int
    title: str
    topics: Optional[List[str]] = []
    courses: Optional[List[str]] = []
    tasks: Optional[List[str]] = []
    projects: Optional[List[str]] = []
    status: str

    class Config:
        from_attributes = True

# Other Schemas
class TestimonialResponse(BaseModel):
    id: int
    name: str
    role: Optional[str] = None
    avatar: Optional[str] = None
    rating: int
    text: str
    company: Optional[str] = None

    class Config:
        from_attributes = True

class FeatureResponse(BaseModel):
    id: int
    icon: str
    title: str
    description: str
    color: str

    class Config:
        from_attributes = True

class DashboardResponse(BaseModel):
    totalUsers: int
    totalCandidates: int
    totalJobs: int
    averageScore: float
    activeUsers: int
    weeklyGrowth: float
    monthlyGrowth: float

class AnalyticsResponse(BaseModel):
    totalUsers: int
    monthlyGrowth: List[Any] = []
    topSkills: List[Any] = []
    topCompanies: List[Any] = []
    hiringTrend: List[Any] = []
    scoreDistribution: List[Any] = []

class ProfilePayload(BaseModel):
    user: UserResponse
    candidate: Optional[CandidateResponse] = None
