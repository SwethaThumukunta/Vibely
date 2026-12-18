# Local Development Setup

## Prerequisites

- **Node.js** (v20+ recommended) and **npm**
- **Python** (3.11+ recommended) and **pip**
- **Docker** and **Docker Compose** (for PostgreSQL and Redis)

## 1. Environment Variables

Copy `.env.example` to `.env` in the repository root (never commit `.env`):

```bash
cp .env.example .env
```

Key environment variables:

| Variable | Description | Example |
| --- | --- | --- |
| `APP_ENV` | Runtime environment name | `development` |
| `DATABASE_URL` | SQLAlchemy PostgreSQL connection string | `postgresql+psycopg://vibely:vibely@localhost:5432/vibely` |
| `POSTGRES_USER` | PostgreSQL user for Docker Compose | `vibely` |
| `POSTGRES_PASSWORD` | PostgreSQL password for Docker Compose | `vibely` |
| `POSTGRES_DB` | PostgreSQL database name for Docker Compose | `vibely` |
| `JWT_SECRET` | Secret key placeholder for future auth module | `change-me` |
| `REDIS_URL` | Redis connection URL | `redis://localhost:6379/0` |
| `FRONTEND_URL` | Frontend dev server origin | `http://localhost:5173` |
| `BACKEND_URL` | Backend dev server base URL | `http://localhost:8000` |

## 2. Infrastructure Services (PostgreSQL & Redis)

Start PostgreSQL and Redis using Docker Compose:

```bash
docker compose up -d postgres redis
```

- **PostgreSQL** will store persistent relational application data via SQLAlchemy and Alembic migrations.
- **Redis** will power caching, online/offline presence, and WebSocket pub/sub messaging in upcoming modules.

## 3. Starting the Backend

```bash
cd backend
python -m venv .venv
# Windows PowerShell:
.\.venv\Scripts\Activate.ps1
# macOS/Linux:
# source .venv/bin/activate

pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

Verify the health endpoint at `http://localhost:8000/health`:

```json
{
  "status": "ok",
  "service": "vibely-backend"
}
```

## 4. Starting the Frontend

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173` in your browser to view the Vibely foundation placeholder page.
