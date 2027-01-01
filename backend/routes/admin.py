
import os
import shutil
import uuid
from pathlib import Path
from pypdf import PdfReader

from fastapi import (
    APIRouter,
    Depends,
    UploadFile,
    File,
    Form,
    Header,
    HTTPException
)
from sqlalchemy.orm import Session
from models import Paper, Note, ExpectedPaper
from database import get_db
from dotenv import load_dotenv

load_dotenv(Path(__file__).resolve().parent.parent / ".env")

router = APIRouter(
    prefix="/admin",
    tags=["Admin Upload"]
)

ADMIN_SECRET_KEY = os.getenv("ADMIN_SECRET_KEY")

UPLOAD_DIR = Path(__file__).resolve().parent.parent / "uploads"
UPLOAD_DIR.mkdir(parents=True, exist_ok=True)


def verify_admin(x_admin_key: str = Header(...)):
    if not ADMIN_SECRET_KEY:
        raise HTTPException(
            status_code=500,
            detail="Admin secret key is not configured"
        )

    if x_admin_key != ADMIN_SECRET_KEY:
        raise HTTPException(
            status_code=403,
            detail="Invalid admin key"
        )


def save_pdf(upload_file: UploadFile):
    if not upload_file.filename or not upload_file.filename.lower().endswith(".pdf"):
        raise HTTPException(
            status_code=400,
            detail="Only PDF files are allowed"
        )

    file_name = f"{uuid.uuid4().hex}.pdf"
    file_path = UPLOAD_DIR / file_name

    with file_path.open("wb") as buffer:
        shutil.copyfileobj(upload_file.file, buffer)

    return str(file_path)


def save_record(db: Session, record, file_path: str):
    try:
        db.add(record)
        db.commit()
        db.refresh(record)
    except Exception:
        db.rollback()
        Path(file_path).unlink(missing_ok=True)
        raise


@router.post("/papers", dependencies=[Depends(verify_admin)])
def upload_paper(
    title: str = Form(...),
    year: int = Form(...),
    subject: str = Form(...),
    pdf: UploadFile = File(...),
    db: Session = Depends(get_db)
):
    file_path = save_pdf(pdf)

    paper = Paper(
        title=title,
        year=year,
        subject=subject,
        file_path=file_path
    )

    save_record(db, paper, file_path)

    return {
        "message": "Paper uploaded successfully",
        "paper_id": paper.id
    }


@router.post("/notes", dependencies=[Depends(verify_admin)])
def upload_note(
    title: str = Form(...),
    semester: int = Form(...),
    branch: str = Form(...),
    subject: str = Form(...),
    unit: int = Form(...),
    pdf: UploadFile = File(...),
    db: Session = Depends(get_db)
):
    file_path = save_pdf(pdf)

    note = Note(
        title=title,
        semester=semester,
        branch=branch,
        subject=subject,
        unit=unit,
        file_path=file_path
    )

    save_record(db, note, file_path)

    return {
        "message": "Notes uploaded successfully",
        "note_id": note.id
    }


@router.post("/extract-pdf-text")
def extract_pdf_text(
    pdf: UploadFile = File(...),
    _: None = Depends(verify_admin)
):
    if not pdf.filename or not pdf.filename.lower().endswith(".pdf"):
        raise HTTPException(
            status_code=400,
            detail="Only PDF files are allowed"
        )

    try:
        reader = PdfReader(pdf.file)

        extracted_text = "\n".join(
            page.extract_text() or ""
            for page in reader.pages
        )

        if not extracted_text.strip():
            raise HTTPException(
                status_code=422,
                detail="No readable text found. This may be a scanned PDF."
            )

        return {
            "filename": pdf.filename,
            "pages": len(reader.pages),
            "text": extracted_text
        }

    except HTTPException:
        raise

    except Exception:
        raise HTTPException(
            status_code=400,
            detail="Could not read PDF file"
        )


@router.post(
    "/expected-papers",
    dependencies=[Depends(verify_admin)]
)
def upload_expected_paper(
    title: str = Form(...),
    year: int = Form(...),
    subject: str = Form(...),
    pdf: UploadFile = File(...),
    db: Session = Depends(get_db)
):
    file_path = save_pdf(pdf)

    paper = ExpectedPaper(
        title=title,
        year=year,
        subject=subject,
        file_path=file_path
    )

    save_record(db, paper, file_path)

    return {
        "message": "Expected paper uploaded successfully",
        "paper_id": paper.id
    }
