from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.database.connection import Base, engine
from app.api import auth, users, candidates, rankings, jobs, applications, dashboard, analytics, features_data

# Create all database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="CareerOS API",
    description="Production-ready FastAPI backend for CareerOS - AI Career Intelligence Platform",
    version="1.0.0"
)

# CORS Middleware - allow frontend dev server
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register all routers
app.include_router(auth.router, prefix="/api")
app.include_router(users.router, prefix="/api")
app.include_router(candidates.router, prefix="/api")
app.include_router(rankings.router, prefix="/api")
app.include_router(jobs.router, prefix="/api")
app.include_router(applications.router, prefix="/api")
app.include_router(dashboard.router, prefix="/api")
app.include_router(analytics.router, prefix="/api")
app.include_router(features_data.router, prefix="/api")

@app.get("/")
def root():
    return {"message": "CareerOS API is running", "docs": "/docs", "version": "1.0.0"}

@app.get("/health")
def health():
    return {"status": "healthy"}
