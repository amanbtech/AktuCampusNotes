
import os
import sys
from pathlib import Path

BACKEND_DIR = Path(__file__).resolve().parent
if str(BACKEND_DIR) not in sys.path:
    sys.path.insert(0, str(BACKEND_DIR))

from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from sqlalchemy import text
from sqlalchemy.orm import Session

from database import engine, Base, get_db
import models
from models import ExpectedPaper
from routes import papers, notes, admin

# Create database tables
Base.metadata.create_all(bind=engine)


# Initialize FastAPI
app = FastAPI(
    title="AKTU Study Hub API",
    description="Backend API for AKTU students' study resources",
    version="1.0.0"
)


# CORS configuration
default_origins = [
    "http://127.0.0.1:5500",
    "http://localhost:5500",
    "http://127.0.0.1:63342",
    "http://localhost:63342",
    "https://amanbtech.github.io",
    "https://aktu-maincampus-otes.onrender.com",
]
extra_origins = [
    origin.strip()
    for origin in os.getenv("ALLOWED_ORIGINS", "").split(",")
    if origin.strip()
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=list(dict.fromkeys(default_origins + extra_origins)),
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register routes
app.include_router(papers.router)
app.include_router(notes.router)
app.include_router(admin.router)


@app.get("/")
def home():
    return {
        "message": "Welcome to AKTU Study Hub API",
        "status": "running"
    }


@app.get("/health")
def health_check(db: Session = Depends(get_db)):
    try:
        db.execute(text("SELECT 1"))
        return {
            "status": "healthy",
            "database": "connected"
        }
    except Exception:
        raise HTTPException(
            status_code=503,
            detail="Database connection failed"
        )


# Get all expected papers
@app.get("/expected-papers/")
def get_expected_papers(
    year: int = None,
    branch: str = None,
    subject: str = None,
    db: Session = Depends(get_db)
):
    query = db.query(ExpectedPaper)

    if year is not None:
        query = query.filter(ExpectedPaper.year == year)

    if branch:
        query = query.filter(
            ExpectedPaper.branch.ilike(f"%{branch}%")
        )

    if subject:
        query = query.filter(
            ExpectedPaper.subject.ilike(f"%{subject}%")
        )

    return query.order_by(
        ExpectedPaper.created_at.desc()
    ).all()
# Get one expected paper
@app.get("/expected-papers/{paper_id}")
def get_expected_paper(
    paper_id: int,
    db: Session = Depends(get_db)
):
    paper = db.query(ExpectedPaper).filter(
        ExpectedPaper.id == paper_id
    ).first()

    if not paper:
        raise HTTPException(
            status_code=404,
            detail="Expected paper not found"
        )

    return paper
@app.get("/expected-papers/{paper_id}/download")
def download_expected_paper(
    paper_id: int,
    db: Session = Depends(get_db)
):
    paper = db.query(ExpectedPaper).filter(
        ExpectedPaper.id == paper_id
    ).first()

    if not paper:
        raise HTTPException(
            status_code=404,
            detail="Expected paper not found"
        )

    if not paper.file_path:
        raise HTTPException(
            status_code=404,
            detail="PDF file not found"
        )

    file_path = Path(paper.file_path)

    if not file_path.is_file():
        raise HTTPException(
            status_code=404,
            detail="PDF file not found"
        )

    return FileResponse(
        path=str(file_path),
        media_type="application/pdf",
        filename=f"{paper.title}.pdf"
    )