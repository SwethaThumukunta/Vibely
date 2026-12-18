# Vibely Architecture Overview

> Current Status: **Module 0 — Project Foundation**

## High-Level Request Flow

```text
React
  ↓
FastAPI
  ↓
Service Layer
  ↓
Repository Layer
  ↓
PostgreSQL
```

## Planned Real-Time Flow

In future modules, real-time capabilities (presence, chat, listening rooms, notifications) will follow:

```text
React
  ↕
WebSocket
  ↕
FastAPI
  ↕
Redis
```

## Frontend Architecture (`frontend/`)

- Feature-based organization under `src/features/` (reserved for upcoming modules).
- Shared, reusable UI components under `src/components/` (`common/`, `layout/`, `feedback/`).
- Application shell, routing, and root providers under `src/app/`.
- API, HTTP, and WebSocket client abstractions under `src/services/`.

## Backend Architecture (`backend/`)

- `app/main.py`: FastAPI entry point (currently exposes only `GET /health`).
- `app/core/`: Configuration (`config.py`), logging (`logging.py`), dependencies (`dependencies.py`), and security placeholders (`security.py`).
- `app/api/v1/`: Versioned API routers (reserved for upcoming modules).
- `app/services/`: Business logic layer.
- `app/repositories/`: Data access layer (API handlers must not query the database directly).
- `app/models/` and `app/schemas/`: SQLAlchemy ORM models and Pydantic schemas kept strictly separate.
- `app/realtime/`: WebSocket handlers and real-time infrastructure (reserved for upcoming modules).
- `app/db/`: SQLAlchemy engine, session management, and declarative `Base`.
- `alembic/`: Database migration environment.
