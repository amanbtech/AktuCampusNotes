# 🎓 AKTU Campus

**A Centralized Academic Resource Platform for AKTU Students**

AKTU Campus is a web-based platform designed to help students of Dr. A.P.J. Abdul Kalam Technical University (AKTU) access academic resources in one place.

The platform provides previous year question papers, study notes, and expected paper patterns to make academic preparation more accessible and organized.

## 🌐 Live Website

[Visit AKTU Campus](https://aktu-maincampus-otes.onrender.com)

## ✨ Key Features

### 1. Previous Year Papers
- Browse question papers by examination year.
- Find papers using subject names and codes.
- Access available PDF question papers.

### 2. Study Notes
- Browse notes semester-wise.
- Filter resources by engineering branch.
- Access subject-wise and unit-wise study materials.

### 3. Expected Paper Patterns
- Browse expected paper patterns by year.
- Filter by branch and subject.
- Access uploaded PDF resources.

### 4. Admin Upload System
- Upload academic PDFs through the FastAPI backend.
- Manage resource metadata such as title, year, subject and branch.
- Secure admin access using an API key.

### 5. Website Analytics
- Google Analytics 4 integration.
- Monitor website traffic and visitor engagement.
- Analyze visitor devices and traffic sources.

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | HTML, CSS, JavaScript |
| Backend | Python, FastAPI |
| Database | PostgreSQL |
| ORM | SQLAlchemy |
| API Documentation | Swagger UI |
| Deployment | Render |
| Version Control | Git, GitHub |
| Analytics | Google Analytics 4 |

## 🏗️ Project Structure

```text
AktuCampusNotes/
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   └── assets/
│
├── backend/
│   ├── main.py
│   ├── database.py
│   ├── models.py
│   ├── requirements.txt
│   │
│   ├── routes/
│   │   ├── papers.py
│   │   ├── notes.py
│   │   └── admin.py
│   │
│   └── uploads/
│
├── .gitignore
└── README.md
```

## ⚙️ Backend Setup

### 1. Clone Repository

```bash
git clone https://github.com/amanbtech/AktuCampusNotes.git
cd AktuCampusNotes
```

### 2. Create Virtual Environment

```bash
python -m venv .venv
```

Activate environment:

**Windows:**
```bash
.venv\Scripts\activate
```

### 3. Install Dependencies

```bash
pip install -r backend/requirements.txt
```

### 4. Configure Environment Variables

Create a `.env` file inside the backend directory.

```env
DATABASE_URL=your_postgresql_database_url
ADMIN_SECRET_KEY=your_admin_secret
```

Never commit database credentials or admin secrets to GitHub.

### 5. Run Backend

```bash
cd backend
uvicorn main:app --reload
```

Backend runs locally at:

`http://127.0.0.1:8000`

### 6. API Documentation

Open Swagger UI:

`http://127.0.0.1:8000/docs`

## 🔗 API Overview

| Endpoint | Purpose |
|---|---|
| `/` | Backend status |
| `/health` | Database health check |
| `/papers/` | Retrieve previous year papers |
| `/expected-papers/` | Retrieve expected papers |
| `/docs` | API documentation |

Admin upload endpoints are documented in Swagger UI.

## 🚀 Deployment

The project uses Render for hosting:

- Frontend: Render Static Site
- Backend: Render Web Service
- Database: PostgreSQL

## 🎯 Project Objective

The primary objective of AKTU Campus is to create a centralized academic resource platform where AKTU students can easily discover and access educational materials.

## 👨‍💻 Developer

**Amandeep**

- GitHub: [@amanbtech](https://github.com/amanbtech)
- Repository: [AktuCampusNotes](https://github.com/amanbtech/AktuCampusNotes)

---

*Built to make academic resources more accessible for AKTU students.*
