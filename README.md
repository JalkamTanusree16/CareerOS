# 🚀 CareerOS — AI Career Intelligence Platform

> A production-ready full-stack application that helps students and professionals navigate their career journey with AI-powered insights, resume analysis, job matching, skill gap analysis, salary predictions, and more.

---

## 📋 Table of Contents

- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Prerequisites](#-prerequisites)
- [Backend Setup & Run](#-backend-setup--run)
- [Frontend Setup & Run](#-frontend-setup--run)
- [Environment Variables](#-environment-variables)
- [Database Seeding](#-database-seeding)
- [API Reference](#-api-reference)
- [Troubleshooting](#-troubleshooting)

---

## 🛠 Tech Stack

### Backend
| Technology | Purpose |
|------------|---------|
| **FastAPI** | REST API framework |
| **SQLAlchemy** | ORM for database interactions |
| **SQLite** (default) / **PostgreSQL** | Database (auto-fallback to SQLite) |
| **Alembic** | Database migrations |
| **Pydantic v2** | Data validation & serialization |
| **python-jose** | JWT token generation & verification |
| **passlib + bcrypt** | Password hashing |
| **uvicorn** | ASGI server |

### Frontend
| Technology | Purpose |
|------------|---------|
| **React 19** | UI framework |
| **Vite 8** | Build tool & dev server |
| **TanStack React Query v5** | Server state management |
| **Axios** | HTTP client |
| **React Router v7** | Client-side routing |
| **Framer Motion** | Animations |
| **Recharts** | Data visualization charts |
| **Lucide React** | Icon library |
| **Tailwind CSS v4** | Utility-first styling |

---

## 📁 Project Structure

```
Career OS/
│
├── backend/                        ← FastAPI backend
│   ├── app/
│   │   ├── api/                    ← Route handlers
│   │   │   ├── auth.py             ← Register / Login / Me
│   │   │   ├── users.py            ← User CRUD + notifications
│   │   │   ├── candidates.py       ← Candidate profile CRUD
│   │   │   ├── rankings.py         ← Rankings & leaderboard
│   │   │   ├── jobs.py             ← Job listings
│   │   │   ├── applications.py     ← Job applications
│   │   │   ├── dashboard.py        ← Dashboard KPIs & chart data
│   │   │   ├── analytics.py        ← Admin analytics
│   │   │   └── features_data.py    ← AI features (resume, skills, interview...)
│   │   ├── auth/
│   │   │   └── jwt_handler.py      ← JWT token & password utilities
│   │   ├── database/
│   │   │   └── connection.py       ← DB engine (PostgreSQL + SQLite fallback)
│   │   ├── models/
│   │   │   └── models.py           ← SQLAlchemy ORM models
│   │   ├── schemas/
│   │   │   └── schemas.py          ← Pydantic schemas
│   │   ├── config.py               ← App settings (env vars)
│   │   └── main.py                 ← App entrypoint + CORS middleware
│   ├── seed.py                     ← Database seeder script
│   ├── requirements.txt            ← Python dependencies
│   ├── .env                        ← Environment variables
│   └── career_os.db                ← SQLite database (auto-created)
│
├── src/                            ← React frontend
│   ├── services/
│   │   └── api.ts                  ← Axios client + all API wrappers
│   ├── context/
│   │   ├── AppContext.jsx          ← Global auth + user state
│   │   └── ThemeContext.jsx        ← Dark/light theme
│   ├── pages/                      ← All page components
│   ├── components/                 ← Shared UI components
│   └── main.jsx                    ← React entry + QueryClientProvider
│
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## ✅ Prerequisites

Make sure the following are installed on your machine:

| Tool | Version | Download |
|------|---------|----------|
| **Node.js** | v18 or higher | https://nodejs.org |
| **Python** | 3.10 or higher | https://python.org |
| **pip** | Latest | Included with Python |

> **PostgreSQL is optional.** The backend automatically falls back to a local SQLite file (`career_os.db`) if PostgreSQL is not available — no extra setup needed.

---

## 🐍 Backend Setup & Run

### Step 1 — Navigate to the backend folder

> ⚠️ Open a **new terminal** and run from the **project root** (`Career OS/`):

```powershell
cd backend
```

### Step 2 — Create a virtual environment (recommended)

**Windows (PowerShell):**
```powershell
python -m venv venv
venv\Scripts\Activate.ps1
```

> If you get an execution policy error, run: `Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser`

**macOS / Linux (Terminal):**
```bash
python3 -m venv venv
source venv/bin/activate
```

### Step 3 — Install Python dependencies

```bash
pip install -r requirements.txt
```

### Step 4 — Configure environment variables

The `.env` file is already present in `backend/`. Edit if needed:

```env
# Primary database (PostgreSQL — optional)
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/career_os

# Fallback database (SQLite — used automatically if PostgreSQL is unavailable)
FALLBACK_DATABASE_URL=sqlite:///./career_os.db

# JWT configuration
JWT_SECRET=supersecretjwtkey12345!
JWT_ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=120
```

> 💡 You do **not** need PostgreSQL installed. If it is not running, the backend silently switches to SQLite.

### Step 5 — Start the backend server

```bash
python -m uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload
```

**Expected output:**
```
INFO:database:Attempting to connect to PostgreSQL...
INFO:database:Could not connect to PostgreSQL. Falling back to SQLite...
INFO:     Uvicorn running on http://127.0.0.1:8000 (Press CTRL+C to quit)
```

### Step 6 — Verify the backend is running

Open your browser and visit:

- **Health check:** http://localhost:8000/health
  → Returns `{ "status": "healthy" }`

- **Interactive API docs (Swagger UI):** http://localhost:8000/docs
  → Explore and test all endpoints interactively

---

## ⚛️ Frontend Setup & Run

### Step 1 — Open a terminal in the project root

Navigate to the `Career OS` folder (where `package.json` lives):

**Windows (PowerShell / Command Prompt):**
```powershell
# Example — adjust path to wherever you downloaded the project
cd "C:\Users\YourName\Downloads\Career OS"
```

**macOS / Linux:**
```bash
cd ~/Downloads/Career\ OS
```

> If your terminal is already inside `Career OS/`, skip this step.

### Step 2 — Install Node.js dependencies

```bash
npm install
```

### Step 3 — Start the frontend development server

```bash
npm run dev
```

**Expected output:**
```
  VITE v8.x.x  ready in XXX ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

### Step 4 — Open the application

Visit **http://localhost:5173** in your browser.

> ⚠️ **The backend must be running first** (on port 8000) before the frontend can load any data. If the backend is down, the UI renders but API calls will fail gracefully.

---

## 🌱 Database Seeding

To pre-populate the database with sample users, jobs, internships, projects, roadmaps, testimonials, and leaderboard data, run the seeder:

```powershell
# Open a terminal inside Career OS/backend/  (with venv active)
cd backend
python seed.py
```

This creates:
- Sample candidate profiles with skills and rankings
- Job listings across different companies and roles
- Internship opportunities
- Project recommendations (Beginner / Intermediate / Advanced)
- A 6-month learning roadmap
- Landing page testimonials and feature cards
- Dashboard chart data (weekly learning, skill growth, career progress)

---

## 📡 API Reference

All API routes are prefixed with `/api`. The full interactive docs are at:
**http://localhost:8000/docs**

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/auth/register` | Register a new user |
| `POST` | `/api/auth/login` | Login and receive JWT token |
| `GET` | `/api/auth/me` | Get current user profile + notifications |

### Users & Candidates
| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/users` | List all users |
| `PUT` | `/api/users/{id}` | Update user name / details |
| `GET` | `/api/candidates` | Search / filter candidates |
| `PUT` | `/api/candidates/{id}` | Update candidate profile (skills, education, etc.) |

### Jobs & Applications
| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/jobs` | List jobs (`role`, `location`, `style`, `min_match` filters) |
| `GET` | `/api/internships` | List internships (`domain`, `remote`, `paid` filters) |
| `POST` | `/api/applications` | Apply to a job |
| `GET` | `/api/leaderboard` | Paginated leaderboard (`sort`, `page`, `limit`, `location`, `role`, `search`) |

### Dashboard & Analytics
| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/dashboard` | KPI metrics + chart data (skill growth, weekly learning, career progress) |
| `GET` | `/api/analytics` | Platform analytics (monthly growth, top skills, hiring trends) |

### AI Features
| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/predict-career` | Career path prediction based on skills & interests |
| `POST` | `/api/predict-salary` | Salary range prediction |
| `POST` | `/api/resume/analyze` | ATS resume scan |
| `POST` | `/api/resume/build` | Real-time ATS builder score (all fields) |
| `GET` | `/api/skills/gap` | Skill gap radar chart + priority matrix |
| `GET` | `/api/skills/heatmap` | Skill demand treemap data |
| `GET` | `/api/interview/readiness` | Interview readiness scores, weak areas, resources & trends |
| `GET` | `/api/coach/prompts` | AI Career Coach suggested prompts |

### Content
| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/projects` | Project recommendations grouped by difficulty |
| `GET` | `/api/roadmap` | User's personalized learning roadmap |
| `GET` | `/api/landing/testimonials` | Landing page testimonials |
| `GET` | `/api/landing/features` | Landing page feature cards |

---

## 🔐 Authentication Flow

1. **Register** at the `/register` page
2. **Login** at the `/login` page — receives a JWT access token
3. Token is stored in `localStorage` as `career_os_token`
4. All protected API requests automatically attach `Authorization: Bearer <token>` via the Axios interceptor in `src/services/api.ts`
5. On logout, the token is cleared and all React Query cache is reset

---

## 🛠 Troubleshooting

### Backend won't start
```
Ensure Python 3.10+ is installed:  python --version
Ensure venv is activated:          (venv) should appear in your terminal prompt
Re-install dependencies:           pip install -r requirements.txt
```

### "Unable to connect" / network errors in the frontend
- Confirm the backend is running: visit http://localhost:8000/health
- Ensure the frontend dev server uses port `5173` (not `127.0.0.1` — use `localhost`)
- Check that CORS is not blocked — the backend allows origins `localhost:5173` and `localhost:3000`

### PostgreSQL connection error in backend logs (non-critical)
This warning is **expected** if you don't have PostgreSQL installed:
```
INFO:database:Could not connect to PostgreSQL. Falling back to SQLite...
```
The backend works perfectly with the SQLite fallback.

### No data showing after login
- Run the seeder: `python seed.py` (from the `backend/` folder with venv active)
- Or register a new account — user-specific data (roadmaps, activities) is seeded on registration

### Port already in use
- Backend: change with `--port XXXX` flag in the uvicorn command, then update `BASE_URL` in `src/services/api.ts`
- Frontend: Vite auto-increments to the next available port if `5173` is busy

---

## 📦 Available Scripts

### Frontend (run from project root)
```bash
npm run dev        # Start development server at http://localhost:5173
npm run build      # Build for production (outputs to /dist)
npm run preview    # Preview the production build locally
```

### Backend (run from `backend/` folder with venv active)
```bash
# Start dev server with auto-reload on file changes
python -m uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload

# Start on a custom port
python -m uvicorn app.main:app --port 8001

# Seed the database with sample data
python seed.py
```

---

> Built with ❤️ using FastAPI + React
