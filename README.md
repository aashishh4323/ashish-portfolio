# Ashish Kumar — Secure, Scalable Developer Portfolio Platform

Production-ready, Figma-faithful developer portfolio engineered with a modular React/TypeScript frontend, a security-first FastAPI backend, real-time WebSocket telemetry, PostgreSQL + Redis readiness, and containerized Nginx reverse-proxy deployment.

---

## Architecture Overview

```text
User Browser
   │  HTTPS (TLS 1.2/1.3) + WSS
   ▼
Cloud DNS / CDN / WAF
   │
   ▼
Nginx Reverse Proxy (gateway)
   ├── Static React + Vite SPA (/ & assets)
   ├── /api/v1/*  ──► FastAPI Modular Monolith
   └── /ws/*      ──► FastAPI WebSocket ConnectionManager
                          ├── PostgreSQL (Persistent Storage & Alembic Migrations)
                          └── Redis (Sliding-Window Rate Limiting & GitHub Cache)
```

### Design & Visual System
- Derived from the Figma portfolio design (`Home`, `Skills`, and `Projects` frames) preserving the studio monochrome Hero with oversized display marquee, `DM Sans` / `Inter` / `IBM Plex Mono` typography, `42px`-radius project showcase cards, 3-column bento Skills grid, cobalt-blue `#3B4FF5` Contact CTA orb, giant signature footer, and floating bottom dock.

---

## Project Structure

- `frontend/` — React 19, TypeScript, Tailwind CSS v4, Framer Motion, Lucide React, Vite
  - Modular components: `Navbar`, `Hero`, `About`, `Skills`, `Projects`, `Experience`, `Education`, `Achievements`, `Certifications`, `ResumeModal`, `Contact`, `Footer`, `ErrorBoundary`
  - Lazy-loaded sections, responsive layout, SEO meta tags, and `Ashish_Kumar_Resume.pdf` viewer/download
- `backend/` — Python 3.11, FastAPI, SQLAlchemy (async), Alembic, Pydantic v2, Redis, Argon2id, PyJWT
  - `app/core/` — Env settings, Argon2id + JWT security, Redis sliding-window rate limiter, structured JSON logging
  - `app/api/v1/` — Versioned endpoints: `/health/live`, `/health/ready`, `/projects`, `/github/repos`, `/resume/view`, `/resume/download`, `/contact`, `/auth/*`, `/admin/*`
  - `app/ws/` — WebSocket manager & `/ws/telemetry` with Origin check, payload limit, rate limit, and heartbeat
  - `tests/` — Pytest integration suite covering security headers, CORS, 413 payload limits, contact validation/rate-limiting, RBAC/JWT/cookies, PDF serving, and WebSockets
- `infra/` — Production TLS 1.2/1.3 Nginx config (`nginx.conf`), local dev gateway (`nginx.dev.conf`), and PostgreSQL backup script
- `.github/workflows/ci.yml` — Automated frontend build/audit and backend pytest verification

---

## Local Development Setup

### 1. Environment Variables
Copy `.env.example` to `.env` and customize values if needed (never commit `.env`). Set `DATABASE_URL` to a PostgreSQL connection string:
```bash
cp .env.example .env
```

### 2. Run Backend (FastAPI)
```bash
cd backend
.venv\Scripts\python.exe -m uvicorn app.main:app --reload --port 8000
```
- Requires `DATABASE_URL` to point to PostgreSQL; set it to your Neon connection string or a local PostgreSQL instance. Redis remains optional and falls back to in-memory rate limiting when unavailable.
- API docs available in dev at `http://127.0.0.1:8000/docs` (automatically disabled when `ENVIRONMENT=production`).

### 3. Run Frontend (React + Vite)
```bash
cd frontend
npm install
npm run dev
```
- Vite dev server runs at `http://localhost:5173` and proxies `/api` and `/ws` cleanly to FastAPI on `:8000`.

### 4. Run Full Stack with Docker Compose
Local development (HTTP on `:8080`):
```bash
docker compose up --build
```
Production overlay (TLS 1.2/1.3 + Certbot + file-mounted secrets + encrypted daily Postgres backups):
```bash
./infra/scripts/init_secrets.sh
docker compose -f docker-compose.yml -f docker-compose.prod.yml up -d --build
```
- Internal database, Redis, and backup sidecar run on an `internal: true` Docker network.
- See `infra/terraform/cloudflare_waf.tf` for declarative Cloudflare DNS/SSL/WAF rate-limit provisioning.

---

## Verification & Testing

### Frontend
```bash
cd frontend
npm run build
```

### Backend
```bash
cd backend
.venv\Scripts\python.exe -m pytest -v
```

---

## Production Deployment Checklist

1. Set `ENVIRONMENT=production`, `COOKIE_SECURE=true`, and a cryptographically random `JWT_SECRET_KEY` via your cloud secrets manager.
2. Mount TLS certificates and deploy `infra/nginx/nginx.conf` (or terminate TLS 1.2/1.3 at Cloudflare / AWS ALB).
3. Run Alembic migrations (`alembic upgrade head`) against managed PostgreSQL.
4. Configure SMTP environment variables (`SMTP_HOST`, `SMTP_PORT`, `SMTP_USERNAME`, `SMTP_PASSWORD`, `SMTP_FROM_EMAIL`) for contact email delivery.
5. Enable automated backups via `infra/scripts/backup_postgres.sh` or managed database snapshots.
6. Review [SECURITY.md](./SECURITY.md) for OWASP Top 10 controls and remaining operational risks.
