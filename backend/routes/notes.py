
from fastapi import APIRouter, Depends, HTTPException
from fastapi.responses import FileResponse
from sqlalchemy.orm import Session
from pathlib import Path

from database import get_db
from models import Note

router = APIRouter(
    prefix="/notes",
    tags=["Notes"]
)


# Get all notes with optional filters
@router.get("/")
def get_notes(
    semester: int = None,
    branch: str = None,
    subject: str = None,
    unit: int = None,
    db: Session = Depends(get_db)
):
    query = db.query(Note)

    if semester is not None:
        query = query.filter(Note.semester == semester)

    if branch:
        query = query.filter(Note.branch.ilike(f"%{branch}%"))

    if subject:
        query = query.filter(Note.subject.ilike(f"%{subject}%"))

    if unit is not None:
        query = query.filter(Note.unit == unit)

    return query.order_by(
        Note.semester,
        Note.branch,
        Note.subject,
        Note.unit
    ).all()


# Get one note
@router.get("/{note_id}")
def get_note(
    note_id: int,
    db: Session = Depends(get_db)
):
    note = db.query(Note).filter(
        Note.id == note_id
    ).first()

    if not note:
        raise HTTPException(
            status_code=404,
            detail="Note not found"
        )

    return note


# Download note PDF
@router.get("/{note_id}/download")
def download_note(
    note_id: int,
    db: Session = Depends(get_db)
):
    note = db.query(Note).filter(
        Note.id == note_id
    ).first()

    if not note:
        raise HTTPException(
            status_code=404,
            detail="Note not found"
        )

    file_path = Path(note.file_path)

    if not file_path.is_file():
        raise HTTPException(
            status_code=404,
            detail="PDF file not found"
        )

    return FileResponse(
        path=str(file_path),
        media_type="application/pdf",
        filename=f"{note.title}.pdf"
    )
