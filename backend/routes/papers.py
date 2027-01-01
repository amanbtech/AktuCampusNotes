
from fastapi import APIRouter, Depends, HTTPException
from fastapi.responses import FileResponse
from sqlalchemy.orm import Session
from pathlib import Path

from database import get_db
from models import Paper

router = APIRouter(
    prefix="/papers",
    tags=["Previous Year Papers"]
)


# Get all papers with filters
@router.get("/")
def get_papers(
    year: int = None,
    branch: str = None,
    subject: str = None,
    db: Session = Depends(get_db)
):
    query = db.query(Paper)

    if year is not None:
        query = query.filter(Paper.year == year)

    if branch:
        query = query.filter(Paper.branch.ilike(f"%{branch}%"))

    if subject:
        query = query.filter(Paper.subject.ilike(f"%{subject}%"))

    return query.order_by(Paper.year.desc()).all()


# Get one paper
@router.get("/{paper_id}")
def get_paper(
    paper_id: int,
    db: Session = Depends(get_db)
):
    paper = db.query(Paper).filter(
        Paper.id == paper_id
    ).first()

    if not paper:
        raise HTTPException(
            status_code=404,
            detail="Paper not found"
        )

    return paper


# Download paper PDF
@router.get("/{paper_id}/download")
def download_paper(
    paper_id: int,
    db: Session = Depends(get_db)
):
    paper = db.query(Paper).filter(
        Paper.id == paper_id
    ).first()

    if not paper:
        raise HTTPException(
            status_code=404,
            detail="Paper not found"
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
