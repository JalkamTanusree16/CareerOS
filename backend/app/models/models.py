from sqlalchemy import Column, Integer, String, Float, Boolean, DateTime, ForeignKey, JSON, Text
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.database.connection import Base

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    email = Column(String, unique=True, index=True, nullable=False)
    password_hash = Column(String, nullable=False)
    role = Column(String, default="user")
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    xp = Column(Integer, default=3420)
    next_level_xp = Column(Integer, default=5000)
    streak = Column(Integer, default=14)
    level = Column(String, default="Rising Star")

    candidate = relationship("Candidate", back_populates="user", uselist=False, cascade="all, delete-orphan")
    notifications = relationship("Notification", back_populates="user", cascade="all, delete-orphan")
    activities = relationship("Activity", back_populates="user", cascade="all, delete-orphan")
    weekly_learning = relationship("WeeklyLearning", back_populates="user", cascade="all, delete-orphan")
    skill_growth = relationship("SkillGrowth", back_populates="user", cascade="all, delete-orphan")
    career_progress = relationship("CareerProgress", back_populates="user", cascade="all, delete-orphan")
    roadmap_steps = relationship("RoadmapStep", back_populates="user", cascade="all, delete-orphan")

class Candidate(Base):
    __tablename__ = "candidates"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), unique=True)
    name = Column(String, nullable=False)
    headline = Column(String)
    experience = Column(String)
    skills = Column(JSON)
    location = Column(String)
    resume_url = Column(String)
    github = Column(String)
    linkedin = Column(String)
    score = Column(Integer, default=0)
    degree = Column(String)
    college = Column(String)
    cgpa = Column(Float)
    education_year = Column(String)
    certifications = Column(JSON)

    user = relationship("User", back_populates="candidate")
    rankings = relationship("Ranking", back_populates="candidate", cascade="all, delete-orphan")
    applications = relationship("Application", back_populates="candidate", cascade="all, delete-orphan")

class Ranking(Base):
    __tablename__ = "rankings"

    id = Column(Integer, primary_key=True, index=True)
    candidate_id = Column(Integer, ForeignKey("candidates.id", ondelete="CASCADE"))
    overall_score = Column(Integer, default=0)
    skill_score = Column(Integer, default=0)
    experience_score = Column(Integer, default=0)
    education_score = Column(Integer, default=0)
    communication_score = Column(Integer, default=0)
    updated_at = Column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now())

    candidate = relationship("Candidate", back_populates="rankings")

class Job(Base):
    __tablename__ = "jobs"

    id = Column(Integer, primary_key=True, index=True)
    company = Column(String, nullable=False)
    logo = Column(String)
    logo_color = Column(String)
    role = Column(String, nullable=False)
    location = Column(String)
    type = Column(String)
    remote = Column(String)
    experience = Column(String)
    salary = Column(String)
    match_score = Column(Integer, default=0)
    posted_days = Column(Integer, default=0)
    tags = Column(JSON)
    missing_skills = Column(JSON)
    strengths = Column(JSON)
    description = Column(Text)
    responsibilities = Column(JSON)
    required_skills = Column(JSON)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    applications = relationship("Application", back_populates="job", cascade="all, delete-orphan")

class Application(Base):
    __tablename__ = "applications"

    id = Column(Integer, primary_key=True, index=True)
    candidate_id = Column(Integer, ForeignKey("candidates.id", ondelete="CASCADE"))
    job_id = Column(Integer, ForeignKey("jobs.id", ondelete="CASCADE"))
    status = Column(String, default="Applied")
    applied_date = Column(DateTime(timezone=True), server_default=func.now())

    candidate = relationship("Candidate", back_populates="applications")
    job = relationship("Job", back_populates="applications")

class Notification(Base):
    __tablename__ = "notifications"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"))
    type = Column(String)
    text = Column(String, nullable=False)
    time = Column(String)
    read = Column(Boolean, default=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    user = relationship("User", back_populates="notifications")

class Activity(Base):
    __tablename__ = "activities"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"))
    action = Column(String, nullable=False)
    detail = Column(String)
    time = Column(String)
    icon = Column(String)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    user = relationship("User", back_populates="activities")

class Internship(Base):
    __tablename__ = "internships"

    id = Column(Integer, primary_key=True, index=True)
    company = Column(String, nullable=False)
    role = Column(String, nullable=False)
    stipend = Column(String)
    duration = Column(String)
    match_score = Column(Integer, default=0)
    domain = Column(String)
    remote = Column(Boolean, default=False)
    paid = Column(Boolean, default=True)
    location = Column(String)
    logo = Column(String)
    logo_color = Column(String)
    tags = Column(JSON)

class Project(Base):
    __tablename__ = "projects"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, nullable=False)
    difficulty = Column(String)
    stack = Column(JSON)
    skills = Column(JSON)
    duration = Column(String)
    impact = Column(Integer)
    description = Column(Text)

class RoadmapStep(Base):
    __tablename__ = "roadmap_steps"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"))
    month = Column(Integer)
    title = Column(String, nullable=False)
    topics = Column(JSON)
    courses = Column(JSON)
    tasks = Column(JSON)
    projects = Column(JSON)
    status = Column(String)

    user = relationship("User", back_populates="roadmap_steps")

class Testimonial(Base):
    __tablename__ = "testimonials"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    role = Column(String)
    avatar = Column(String)
    rating = Column(Integer, default=5)
    text = Column(Text)
    company = Column(String)

class Feature(Base):
    __tablename__ = "features"

    id = Column(Integer, primary_key=True, index=True)
    icon = Column(String, nullable=False)
    title = Column(String, nullable=False)
    description = Column(Text)
    color = Column(String)

class WeeklyLearning(Base):
    __tablename__ = "weekly_learning"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"))
    day = Column(String, nullable=False)
    hours = Column(Float, default=0.0)

    user = relationship("User", back_populates="weekly_learning")

class SkillGrowth(Base):
    __tablename__ = "skill_growth"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"))
    month = Column(String, nullable=False)
    score = Column(Integer, default=0)

    user = relationship("User", back_populates="skill_growth")

class CareerProgress(Base):
    __tablename__ = "career_progress"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"))
    month = Column(String, nullable=False)
    skills = Column(Integer, default=0)
    projects = Column(Integer, default=0)
    certs = Column(Integer, default=0)

    user = relationship("User", back_populates="career_progress")
