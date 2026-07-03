"""
CareerOS Database Seed Script
Run with: python seed.py (from backend/ directory)
"""
import sys
import os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from app.database.connection import SessionLocal, Base, engine
from app.models.models import (
    User, Candidate, Ranking, Job, Internship, Project,
    RoadmapStep, Testimonial, Feature, WeeklyLearning,
    SkillGrowth, CareerProgress, Notification, Activity
)
from app.auth.jwt_handler import get_password_hash

Base.metadata.create_all(bind=engine)
db = SessionLocal()

def clear_all():
    print("Clearing existing data...")
    db.query(Ranking).delete()
    db.query(Activity).delete()
    db.query(Notification).delete()
    db.query(WeeklyLearning).delete()
    db.query(SkillGrowth).delete()
    db.query(CareerProgress).delete()
    db.query(RoadmapStep).delete()
    db.query(Candidate).delete()
    db.query(User).delete()
    db.query(Job).delete()
    db.query(Internship).delete()
    db.query(Project).delete()
    db.query(Testimonial).delete()
    db.query(Feature).delete()
    db.commit()
    print("Done clearing.")

def seed_users():
    print("Seeding users & candidates...")
    users_data = [
        {
            "name": "Alex Johnson", "email": "alex@careeros.ai", "password": "password123",
            "xp": 3420, "streak": 14, "level": "Rising Star",
            "candidate": {
                "headline": "Full Stack Developer", "experience": "2-4 years",
                "skills": ["React", "Node.js", "Python", "MongoDB", "TypeScript", "AWS", "Docker", "GraphQL"],
                "location": "Bangalore", "score": 82, "degree": "B.Tech Computer Science",
                "college": "IIT Bombay", "cgpa": 8.4, "education_year": "2024",
                "certifications": ["AWS Cloud Practitioner", "Meta Frontend Developer"]
            },
            "ranking": {"overall_score": 82, "skill_score": 80, "experience_score": 70, "education_score": 85, "communication_score": 71},
            "weekly": [2.0, 3.5, 1.0, 4.0, 2.5, 5.0, 1.5],
            "growth": [45, 52, 58, 65, 71, 78, 82],
            "progress": [(6,2,0),(7,3,1),(8,3,1),(10,4,1),(11,5,2),(13,6,2)],
        },
        {
            "name": "Riya Kapoor", "email": "riya@careeros.ai", "password": "password123",
            "xp": 9800, "streak": 45, "level": "Elite",
            "candidate": {
                "headline": "ML Engineer", "experience": "4-6 years",
                "skills": ["Python", "TensorFlow", "PyTorch", "Kubernetes", "AWS", "Spark", "SQL"],
                "location": "Hyderabad", "score": 98, "degree": "M.Tech AI",
                "college": "IIT Delhi", "cgpa": 9.2, "education_year": "2022",
                "certifications": ["AWS Solutions Architect", "GCP Professional ML"]
            },
            "ranking": {"overall_score": 98, "skill_score": 97, "experience_score": 95, "education_score": 99, "communication_score": 90},
            "weekly": [3.0, 4.0, 2.0, 5.0, 3.5, 6.0, 2.0],
            "growth": [60, 70, 78, 85, 90, 95, 98],
            "progress": [(8,4,1),(9,5,2),(11,5,2),(12,6,3),(14,7,3),(15,8,4)],
        },
        {
            "name": "Arjun Dev", "email": "arjun@careeros.ai", "password": "password123",
            "xp": 9200, "streak": 30, "level": "Pro",
            "candidate": {
                "headline": "Full Stack Developer", "experience": "3-5 years",
                "skills": ["React", "Node.js", "PostgreSQL", "Docker", "Redis", "GraphQL"],
                "location": "Bangalore", "score": 92, "degree": "B.Tech CSE",
                "college": "NIT Trichy", "cgpa": 8.8, "education_year": "2021",
                "certifications": ["AWS Developer Associate"]
            },
            "ranking": {"overall_score": 92, "skill_score": 90, "experience_score": 88, "education_score": 87, "communication_score": 85},
            "weekly": [2.5, 3.0, 2.0, 4.0, 3.0, 4.5, 1.5],
            "growth": [50, 60, 68, 75, 82, 88, 92],
            "progress": [(7,3,1),(8,4,1),(9,4,2),(11,5,2),(12,6,2),(14,7,3)],
        },
        {
            "name": "Meera Shah", "email": "meera@careeros.ai", "password": "password123",
            "xp": 8750, "streak": 25, "level": "Pro",
            "candidate": {
                "headline": "Data Scientist", "experience": "3-4 years",
                "skills": ["Python", "R", "Pandas", "Scikit-learn", "SQL", "Tableau", "Power BI"],
                "location": "Mumbai", "score": 87, "degree": "M.Sc Statistics",
                "college": "IIT Bombay", "cgpa": 9.0, "education_year": "2022",
                "certifications": ["Google Data Analytics", "Tableau Desktop Specialist"]
            },
            "ranking": {"overall_score": 87, "skill_score": 85, "experience_score": 80, "education_score": 92, "communication_score": 82},
            "weekly": [2.0, 3.0, 2.5, 3.5, 2.0, 5.0, 1.0],
            "growth": [48, 56, 63, 70, 76, 82, 87],
            "progress": [(6,2,1),(7,3,1),(8,4,1),(10,4,2),(11,5,2),(12,6,3)],
        },
        {
            "name": "Kiran Bose", "email": "kiran@careeros.ai", "password": "password123",
            "xp": 3100, "streak": 10, "level": "Rising Star",
            "candidate": {
                "headline": "DevOps Engineer", "experience": "1-3 years",
                "skills": ["Docker", "Kubernetes", "AWS", "Terraform", "Jenkins", "Linux"],
                "location": "Pune", "score": 31, "degree": "B.E. Computer Engineering",
                "college": "COEP Pune", "cgpa": 7.8, "education_year": "2023",
                "certifications": ["AWS Cloud Practitioner"]
            },
            "ranking": {"overall_score": 73, "skill_score": 72, "experience_score": 65, "education_score": 75, "communication_score": 70},
            "weekly": [1.5, 2.0, 1.0, 3.0, 2.0, 3.5, 1.0],
            "growth": [35, 42, 48, 55, 60, 65, 70],
            "progress": [(4,1,0),(5,2,1),(6,2,1),(7,3,1),(8,3,1),(9,4,1)],
        },
        {
            "name": "Pooja Nair", "email": "pooja@careeros.ai", "password": "password123",
            "xp": 2900, "streak": 7, "level": "Beginner",
            "candidate": {
                "headline": "Mobile Developer", "experience": "1-2 years",
                "skills": ["React Native", "Flutter", "JavaScript", "Dart", "Firebase"],
                "location": "Bangalore", "score": 29, "degree": "B.Tech IT",
                "college": "VIT Vellore", "cgpa": 8.1, "education_year": "2024",
                "certifications": []
            },
            "ranking": {"overall_score": 69, "skill_score": 70, "experience_score": 60, "education_score": 74, "communication_score": 65},
            "weekly": [1.0, 2.0, 1.5, 2.5, 1.5, 3.0, 1.0],
            "growth": [30, 38, 44, 50, 56, 62, 67],
            "progress": [(3,1,0),(4,1,0),(5,2,0),(6,2,1),(7,3,1),(8,3,1)],
        },
    ]

    months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"]
    prog_months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"]
    days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]

    for u in users_data:
        user = User(
            name=u["name"], email=u["email"],
            password_hash=get_password_hash(u["password"]),
            xp=u["xp"], next_level_xp=10000, streak=u["streak"], level=u["level"]
        )
        db.add(user)
        db.flush()

        c = u["candidate"]
        candidate = Candidate(
            user_id=user.id, name=u["name"],
            headline=c["headline"], experience=c["experience"],
            skills=c["skills"], location=c["location"], score=c["score"],
            degree=c["degree"], college=c["college"], cgpa=c["cgpa"],
            education_year=c["education_year"], certifications=c["certifications"]
        )
        db.add(candidate)
        db.flush()

        r = u["ranking"]
        db.add(Ranking(
            candidate_id=candidate.id,
            overall_score=r["overall_score"], skill_score=r["skill_score"],
            experience_score=r["experience_score"], education_score=r["education_score"],
            communication_score=r["communication_score"]
        ))

        for i, day in enumerate(days):
            db.add(WeeklyLearning(user_id=user.id, day=day, hours=u["weekly"][i]))

        for i, month in enumerate(months):
            db.add(SkillGrowth(user_id=user.id, month=month, score=u["growth"][i]))

        for i, month in enumerate(prog_months):
            s, p, c_count = u["progress"][i]
            db.add(CareerProgress(user_id=user.id, month=month, skills=s, projects=p, certs=c_count))

        # Default roadmap for each user
        roadmap_template = [
            {"month": 1, "title": "Foundations", "topics": ["JavaScript ES6+", "TypeScript Basics", "React Fundamentals"], "courses": ["The Complete JavaScript Course (Udemy)", "TypeScript: The Complete Developer Guide"], "tasks": ["Build 3 JS mini-projects", "TypeScript exercises", "Complete React tutorial"], "projects": ["Todo App in TypeScript", "React Counter"], "status": "completed"},
            {"month": 2, "title": "Advanced Frontend", "topics": ["React Advanced Patterns", "State Management", "React Query"], "courses": ["React — The Complete Guide", "Redux Toolkit Crash Course"], "tasks": ["Build 2 React apps", "Contribute to open source", "5 LeetCode solutions"], "projects": ["Full CRUD App with Redux", "API Dashboard"], "status": "completed"},
            {"month": 3, "title": "Backend & APIs", "topics": ["Node.js & Express", "REST API Design", "Databases"], "courses": ["Node.js — The Complete Guide", "SQL & PostgreSQL Masterclass"], "tasks": ["Build 2 REST APIs", "Design DB schemas", "API security"], "projects": ["Blog API with Auth", "Full-Stack App"], "status": "in-progress"},
            {"month": 4, "title": "Cloud & DevOps", "topics": ["AWS Core Services", "Docker & Containers", "CI/CD Pipelines"], "courses": ["AWS Certified Developer", "Docker and Kubernetes Bootcamp"], "tasks": ["Deploy app to AWS", "Dockerize projects", "Setup GitHub Actions"], "projects": ["Dockerized API on EC2", "CI/CD Pipeline"], "status": "not-started"},
            {"month": 5, "title": "System Design", "topics": ["Scalability Principles", "Caching", "Message Queues", "Load Balancing"], "courses": ["Grokking System Design", "Distributed Systems Concepts"], "tasks": ["Study 10 design problems", "Mock design interviews", "Read System Design Primer"], "projects": ["Design Twitter Clone", "Design URL Shortener"], "status": "not-started"},
            {"month": 6, "title": "Interview & Launch", "topics": ["DSA Review", "Behavioral Interview Prep", "Negotiation Skills"], "courses": ["Blind 75 LeetCode", "Interview Prep Masterclass"], "tasks": ["Solve 50 LeetCode", "10 mock interviews", "Portfolio review"], "projects": ["Final Capstone Project", "Open Source Contribution"], "status": "not-started"},
        ]
        for step in roadmap_template:
            db.add(RoadmapStep(user_id=user.id, **step))

        db.add(Notification(user_id=user.id, type="achievement", text=f"Welcome to CareerOS, {u['name']}! 🚀", time="Today", read=False))
        db.add(Activity(user_id=user.id, action="Skill gap analyzed", detail="Target: Senior Frontend", time="2d ago", icon="zap"))

    db.commit()
    print(f"  Seeded {len(users_data)} users with candidates, rankings, roadmaps.")

def seed_jobs():
    print("Seeding jobs...")
    jobs = [
        {"company": "Google", "logo": "G", "logo_color": "#4285F4", "role": "Senior Frontend Engineer", "location": "Bangalore, India", "type": "Full-time", "remote": "Hybrid", "experience": "3-5 years", "salary": "₹30-45 LPA", "match_score": 92, "posted_days": 2, "tags": ["React", "TypeScript", "GraphQL"], "missing_skills": ["Go", "Kubernetes"], "strengths": ["React", "TypeScript", "Node.js"], "description": "Build user-facing features for Google Search.", "responsibilities": ["Develop scalable frontend components", "Collaborate with design teams", "Lead code reviews", "Optimize performance"], "required_skills": ["React", "TypeScript", "GraphQL", "Go", "Kubernetes", "Testing"]},
        {"company": "Microsoft", "logo": "M", "logo_color": "#00A4EF", "role": "Full Stack Developer", "location": "Hyderabad, India", "type": "Full-time", "remote": "Remote", "experience": "2-4 years", "salary": "₹25-35 LPA", "match_score": 87, "posted_days": 5, "tags": ["React", "Azure", "C#"], "missing_skills": ["C#", "Azure DevOps"], "strengths": ["React", "TypeScript", "Docker"], "description": "Work on Microsoft 365 platform serving millions.", "responsibilities": ["Build full-stack features", "Work with Azure cloud", "Write unit tests", "Participate in sprints"], "required_skills": ["React", "C#", "Azure", "SQL", "DevOps"]},
        {"company": "Flipkart", "logo": "F", "logo_color": "#F8711D", "role": "Software Development Engineer II", "location": "Bangalore, India", "type": "Full-time", "remote": "Onsite", "experience": "2-5 years", "salary": "₹22-32 LPA", "match_score": 81, "posted_days": 3, "tags": ["React", "Java", "Kafka"], "missing_skills": ["Java", "Kafka", "Spring Boot"], "strengths": ["React", "Python", "MongoDB"], "description": "Drive product development for Flipkart e-commerce.", "responsibilities": ["Design microservices", "Scale to millions of transactions", "Own end-to-end delivery"], "required_skills": ["Java", "React", "Kafka", "Spring Boot", "MySQL"]},
        {"company": "Razorpay", "logo": "R", "logo_color": "#2EB8E6", "role": "Frontend Engineer", "location": "Bangalore, India", "type": "Full-time", "remote": "Hybrid", "experience": "1-3 years", "salary": "₹18-28 LPA", "match_score": 89, "posted_days": 1, "tags": ["React", "Node.js", "AWS"], "missing_skills": ["Payments Domain", "Redis"], "strengths": ["React", "Node.js", "AWS", "TypeScript"], "description": "Build payment products used by 8M+ businesses.", "responsibilities": ["Develop payment UI flows", "Work on SDK integrations", "Maintain 99.99% uptime"], "required_skills": ["React", "Node.js", "AWS", "Redis", "TypeScript"]},
        {"company": "Swiggy", "logo": "S", "logo_color": "#FC8019", "role": "React Native Developer", "location": "Bangalore, India", "type": "Full-time", "remote": "Hybrid", "experience": "1-3 years", "salary": "₹16-24 LPA", "match_score": 72, "posted_days": 7, "tags": ["React Native", "JavaScript", "iOS"], "missing_skills": ["React Native", "iOS", "Swift"], "strengths": ["JavaScript", "React", "Node.js"], "description": "Build and improve the Swiggy consumer apps.", "responsibilities": ["Develop cross-platform features", "Optimize for low-end devices", "A/B test features"], "required_skills": ["React Native", "JavaScript", "iOS/Android", "Redux"]},
        {"company": "CRED", "logo": "C", "logo_color": "#1C1C2E", "role": "Backend Engineer", "location": "Bangalore, India", "type": "Full-time", "remote": "Onsite", "experience": "2-4 years", "salary": "₹20-30 LPA", "match_score": 65, "posted_days": 10, "tags": ["Python", "Django", "Postgres"], "missing_skills": ["Django", "Postgres", "Celery"], "strengths": ["Python", "MongoDB", "Docker"], "description": "Build backend systems for CRED fintech platform.", "responsibilities": ["Design REST APIs at scale", "Build data pipelines", "Work with payments products"], "required_skills": ["Python", "Django", "PostgreSQL", "Redis", "Celery"]},
        {"company": "Stripe", "logo": "S", "logo_color": "#635BFF", "role": "Software Engineer", "location": "Remote", "type": "Full-time", "remote": "Remote", "experience": "3-6 years", "salary": "$120-180K", "match_score": 78, "posted_days": 4, "tags": ["TypeScript", "Go", "PostgreSQL"], "missing_skills": ["Go", "Distributed Systems"], "strengths": ["TypeScript", "Node.js", "PostgreSQL"], "description": "Build the financial infrastructure for the internet.", "responsibilities": ["Build highly reliable payment APIs", "Optimize data pipelines", "Write extensive tests"], "required_skills": ["TypeScript", "Go", "PostgreSQL", "Redis", "Kafka"]},
        {"company": "Amazon", "logo": "A", "logo_color": "#FF9900", "role": "SDE II", "location": "Hyderabad, India", "type": "Full-time", "remote": "Hybrid", "experience": "3-5 years", "salary": "₹35-55 LPA", "match_score": 85, "posted_days": 2, "tags": ["Java", "AWS", "Microservices"], "missing_skills": ["Java", "Spring Boot"], "strengths": ["AWS", "Docker", "Python"], "description": "Build next-gen e-commerce features at Amazon scale.", "responsibilities": ["Design distributed systems", "Improve reliability", "Mentor junior engineers"], "required_skills": ["Java", "AWS", "SQL", "Microservices", "System Design"]},
    ]
    for j in jobs:
        db.add(Job(**j))
    db.commit()
    print(f"  Seeded {len(jobs)} jobs.")

def seed_internships():
    print("Seeding internships...")
    internships = [
        {"company": "Google", "role": "SWE Intern", "stipend": "₹2L/month", "duration": "3 months", "match_score": 88, "domain": "Software", "remote": False, "paid": True, "location": "Bangalore", "logo": "G", "logo_color": "#4285F4", "tags": ["React", "Python", "GCP"]},
        {"company": "Microsoft", "role": "Azure Cloud Intern", "stipend": "₹1.5L/month", "duration": "6 months", "match_score": 82, "domain": "Cloud", "remote": True, "paid": True, "location": "Remote", "logo": "M", "logo_color": "#00A4EF", "tags": ["Azure", "TypeScript", "C#"]},
        {"company": "Razorpay", "role": "Frontend Intern", "stipend": "₹80K/month", "duration": "3 months", "match_score": 90, "domain": "Fintech", "remote": False, "paid": True, "location": "Bangalore", "logo": "R", "logo_color": "#2EB8E6", "tags": ["React", "Node.js"]},
        {"company": "Notion", "role": "Product Engineering Intern", "stipend": "$5K/month", "duration": "3 months", "match_score": 79, "domain": "Productivity", "remote": True, "paid": True, "location": "Remote", "logo": "N", "logo_color": "#000000", "tags": ["React", "TypeScript", "Postgres"]},
        {"company": "Groww", "role": "Data Science Intern", "stipend": "₹60K/month", "duration": "6 months", "match_score": 65, "domain": "Fintech", "remote": False, "paid": True, "location": "Bangalore", "logo": "G", "logo_color": "#00D09C", "tags": ["Python", "ML", "Pandas"]},
        {"company": "OpenAI", "role": "AI Research Intern", "stipend": "$6K/month", "duration": "6 months", "match_score": 91, "domain": "AI_ML", "remote": True, "paid": True, "location": "Remote", "logo": "O", "logo_color": "#000000", "tags": ["PyTorch", "Transformers", "Python"]},
        {"company": "Meta", "role": "ML Engineering Intern", "stipend": "₹2.5L/month", "duration": "3 months", "match_score": 86, "domain": "AI_ML", "remote": False, "paid": True, "location": "Bangalore", "logo": "M", "logo_color": "#1877F2", "tags": ["Python", "PyTorch", "C++"]},
        {"company": "Uber", "role": "Data Analyst Intern", "stipend": "₹1.2L/month", "duration": "6 months", "match_score": 84, "domain": "Data_Science", "remote": False, "paid": True, "location": "Hyderabad", "logo": "U", "logo_color": "#000000", "tags": ["SQL", "Python", "Tableau"]},
        {"company": "Stripe", "role": "PM Intern", "stipend": "$7K/month", "duration": "3 months", "match_score": 80, "domain": "Product_Management", "remote": True, "paid": True, "location": "Remote", "logo": "S", "logo_color": "#635BFF", "tags": ["Product Strategy", "SQL", "Analytics"]},
        {"company": "CrowdStrike", "role": "Cybersecurity Intern", "stipend": "₹1L/month", "duration": "6 months", "match_score": 83, "domain": "Cybersecurity", "remote": False, "paid": True, "location": "Pune", "logo": "C", "logo_color": "#CC0000", "tags": ["Network Security", "Linux", "Python"]},
        {"company": "Figma", "role": "Product Design Intern", "stipend": "$5.5K/month", "duration": "3 months", "match_score": 87, "domain": "UI_UX", "remote": True, "paid": True, "location": "Remote", "logo": "F", "logo_color": "#F24E1E", "tags": ["Figma", "UI Design", "Prototyping"]},
        {"company": "Airbnb", "role": "Growth Marketing Intern", "stipend": "$4.5K/month", "duration": "3 months", "match_score": 82, "domain": "Marketing", "remote": True, "paid": True, "location": "Remote", "logo": "A", "logo_color": "#FF5A5F", "tags": ["SEO", "Google Analytics", "SQL"]},
    ]
    for i in internships:
        db.add(Internship(**i))
    db.commit()
    print(f"  Seeded {len(internships)} internships.")

def seed_projects():
    print("Seeding projects...")
    projects = [
        {"title": "Personal Portfolio Website", "difficulty": "Beginner", "stack": ["HTML", "CSS", "JavaScript"], "skills": ["Web Design", "Responsive Layout"], "duration": "1-2 weeks", "impact": 72, "description": "Create a professional portfolio showcasing your work and skills."},
        {"title": "Weather Dashboard", "difficulty": "Beginner", "stack": ["React", "OpenWeather API"], "skills": ["React Hooks", "API Integration", "State Management"], "duration": "1 week", "impact": 68, "description": "Build a real-time weather app with location search."},
        {"title": "Expense Tracker", "difficulty": "Beginner", "stack": ["React", "localStorage"], "skills": ["CRUD", "Data Visualization", "React"], "duration": "1-2 weeks", "impact": 65, "description": "Track income and expenses with category filtering and charts."},
        {"title": "Quiz App", "difficulty": "Beginner", "stack": ["React", "Open Trivia API"], "skills": ["API Calls", "State Management", "Timer"], "duration": "1 week", "impact": 60, "description": "A quiz app with categories, timers, and score tracking."},
        {"title": "Full-Stack E-Commerce", "difficulty": "Intermediate", "stack": ["React", "Node.js", "MongoDB", "Stripe"], "skills": ["REST APIs", "Auth", "Payment Integration", "Database Design"], "duration": "4-6 weeks", "impact": 92, "description": "Complete online store with cart, auth, payments, and admin dashboard."},
        {"title": "Real-Time Chat App", "difficulty": "Intermediate", "stack": ["React", "Socket.io", "Node.js", "Redis"], "skills": ["WebSockets", "Real-time", "Session Management"], "duration": "3-4 weeks", "impact": 88, "description": "Chat application with rooms, direct messages, and file sharing."},
        {"title": "Job Board Platform", "difficulty": "Intermediate", "stack": ["React", "Node.js", "PostgreSQL", "AWS S3"], "skills": ["Full Stack", "Search & Filter", "File Upload"], "duration": "4-5 weeks", "impact": 85, "description": "Job posting and application platform with search, filters, and notifications."},
        {"title": "AI Content Generator", "difficulty": "Intermediate", "stack": ["React", "Python", "FastAPI", "OpenAI"], "skills": ["AI APIs", "Python Backend", "Prompt Engineering"], "duration": "2-3 weeks", "impact": 90, "description": "Generate blog posts, emails, and marketing copy using GPT."},
        {"title": "Distributed Task Queue", "difficulty": "Advanced", "stack": ["Python", "Celery", "RabbitMQ", "Docker", "K8s"], "skills": ["Distributed Systems", "Message Queues", "Container Orchestration"], "duration": "6-8 weeks", "impact": 97, "description": "Build a Celery-like distributed task processing system from scratch."},
        {"title": "ML Model Deployment Platform", "difficulty": "Advanced", "stack": ["Python", "FastAPI", "Docker", "Kubernetes", "MLflow"], "skills": ["MLOps", "Model Serving", "CI/CD", "Monitoring"], "duration": "8-10 weeks", "impact": 96, "description": "Platform for training, versioning, and serving ML models at scale."},
        {"title": "GraphQL API Gateway", "difficulty": "Advanced", "stack": ["Node.js", "GraphQL", "Redis", "PostgreSQL"], "skills": ["GraphQL", "API Design", "Caching", "Performance"], "duration": "5-6 weeks", "impact": 93, "description": "Federation-ready GraphQL gateway with caching, auth, and rate limiting."},
        {"title": "Real-time Collaborative Editor", "difficulty": "Advanced", "stack": ["React", "Socket.io", "CRDT", "Node.js"], "skills": ["CRDTs", "Conflict Resolution", "WebSockets", "Real-time"], "duration": "8-10 weeks", "impact": 98, "description": "Google Docs-like collaborative text editor with conflict-free editing."},
    ]
    for p in projects:
        db.add(Project(**p))
    db.commit()
    print(f"  Seeded {len(projects)} projects.")

def seed_testimonials():
    print("Seeding testimonials...")
    testimonials = [
        {"name": "Priya Sharma", "role": "SDE @ Amazon", "avatar": "PS", "rating": 5, "text": "CareerOS completely transformed my job search. The AI coach guided me through every step, and I landed my dream role at Amazon within 3 months!", "company": "Amazon"},
        {"name": "Rahul Mehta", "role": "Frontend Engineer @ Google", "avatar": "RM", "rating": 5, "text": "The skill gap analysis was a game-changer. It showed me exactly what I was missing for top tech roles, and the learning roadmap got me there fast.", "company": "Google"},
        {"name": "Ananya Singh", "role": "Data Scientist @ Netflix", "avatar": "AS", "rating": 5, "text": "The resume analyzer pushed my ATS score from 52 to 89. I started getting callbacks from top companies immediately after implementing the suggestions.", "company": "Netflix"},
        {"name": "Vikram Nair", "role": "Product Manager @ Flipkart", "avatar": "VN", "rating": 5, "text": "The career prediction tool accurately predicted my transition from engineering to product management. The roadmap it generated was incredibly detailed.", "company": "Flipkart"},
    ]
    for t in testimonials:
        db.add(Testimonial(**t))
    db.commit()
    print(f"  Seeded {len(testimonials)} testimonials.")

def seed_features():
    print("Seeding features...")
    features = [
        {"icon": "Brain", "title": "AI Career Prediction", "description": "Get your ideal role predicted with 95% accuracy using AI analysis of your profile.", "color": "indigo"},
        {"icon": "Search", "title": "Smart Job Matching", "description": "Match with jobs that fit your exact skill set. See match percentages and gaps instantly.", "color": "cyan"},
        {"icon": "FileText", "title": "Resume Analyzer", "description": "ATS-optimize your resume. Get detailed feedback on keywords, structure, and impact.", "color": "purple"},
        {"icon": "Zap", "title": "Skill Gap Analysis", "description": "Visualize the gap between your current skills and your target role requirements.", "color": "amber"},
        {"icon": "Map", "title": "Learning Roadmap", "description": "Get a personalized 6-month roadmap with courses, projects, and milestones.", "color": "emerald"},
        {"icon": "Code", "title": "Project Recommendations", "description": "Build resume-worthy projects tailored to your target role and current skill level.", "color": "indigo"},
        {"icon": "Mic", "title": "Interview Readiness", "description": "Assess your interview readiness across technical, aptitude, and communication domains.", "color": "rose"},
        {"icon": "DollarSign", "title": "Salary Predictor", "description": "Benchmark your salary against market data based on your skills and location.", "color": "cyan"},
        {"icon": "MessageSquare", "title": "AI Career Coach", "description": "24/7 AI assistant for career guidance, resume tips, and interview preparation.", "color": "purple"},
        {"icon": "Briefcase", "title": "Internship Explorer", "description": "Discover internships with match scores tailored to your profile.", "color": "amber"},
        {"icon": "Trophy", "title": "Progress Tracker", "description": "Gamified career tracking with XP, achievements, streaks, and leaderboards.", "color": "emerald"},
        {"icon": "TrendingUp", "title": "Career Analytics", "description": "Deep insights into industry trends, skill demand, and career trajectories.", "color": "rose"},
    ]
    for f in features:
        db.add(Feature(**f))
    db.commit()
    print(f"  Seeded {len(features)} features.")

if __name__ == "__main__":
    print("=== CareerOS Database Seed Script ===")
    clear_all()
    seed_users()
    seed_jobs()
    seed_internships()
    seed_projects()
    seed_testimonials()
    seed_features()
    db.close()
    print("\nDatabase seeded successfully!")
    print("   Demo login: alex@careeros.ai / password123")
