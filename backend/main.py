
from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

from database import engine, Base, get_db
import models
from models import ExpectedPaper
from routes import papers, notes, admin
from fastapi.responses import FileResponse
from pathlib import Path

# Create database tables
Base.metadata.create_all(bind=engine)


# Initialize FastAPI
app = FastAPI(
    title="AKTU Study Hub API",
    description="Backend API for AKTU students' study resources",
    version="1.0.0"
)


# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://127.0.0.1:5500",
        "http://localhost:5500",
        "http://127.0.0.1:63342",
        "http://localhost:63342"
    ],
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
        db.execute(__import__("sqlalchemy").text("SELECT 1"))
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