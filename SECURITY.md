# Security Architecture & OWASP Top 10 Review

This document describes the security controls implemented in Ashish Kumar's portfolio platform, remaining operational risks, and mandatory production deployment requirements.

> **Important Disclaimer:** Passing automated tests and implementing defensive headers does not make any internet-facing system "100% secure." Security requires continuous secret rotation, patched dependencies, TLS certificate renewal, WAF rules, and log monitoring.

---

## 1. Network & Transport Security

- **TLS / HTTPS & WSS:** `infra/nginx/nginx.conf` enforces HTTP -> HTTPS (`301`) redirection, `TLSv1.2` / `TLSv1.3` only, HSTS (`max-age=63072000; includeSubDomains; preload`), and encrypted `wss://` proxy upgrades for `/ws/telemetry`.
- **Network Segmentation:** In `docker-compose.yml`, `postgres`, `redis`, and `backend` reside exclusively on an `internal: true` Docker network. Only the Nginx `gateway` container binds a host port on the `edge` network.
- **TCP vs. Application Security:** TCP provides reliable ordered delivery only; confidentiality, integrity, and authenticity are enforced via TLS 1.2/1.3, Origin validation, signed JWTs, and CSRF checks.

---

## 2. OWASP Top 10 Controls Implemented

| Category | Control Implemented |
| :--- | :--- |
| **A01 Broken Access Control** | RBAC (`require_admin`) on `/api/v1/admin/*`; public visitors require no login; `Origin` allowlist enforced on `/ws/telemetry`; CORS locked to `ALLOWED_ORIGINS`. |
| **A02 Cryptographic Failures** | Passwords hashed with **Argon2id** (`argon2-cffi`); short-lived JWTs (`15m`) with `iss`/`aud`/`exp`/`jti` validation; `HttpOnly`, `SameSite`, and `Secure` (prod) cookies; zero secrets in frontend code or Git. |
| **A03 Injection & XSS** | SQLAlchemy ORM parameterized queries (zero raw string SQL interpolation); Pydantic schema validation; `html.escape` + control-character/CRLF stripping in `ContactCreateRequest`; strict `Content-Security-Policy` headers. |
| **A04 Insecure Design** | Honeypot spam field (`website`), per-IP sliding-window rate limiting (Redis-backed with in-memory fallback) on `/contact` (`5/hr`), `/auth/login` (`5/15m`), `/github/repos`, and `/ws/telemetry`; 1 MiB request payload cap (`413`). |
| **A05 Security Misconfiguration** | Swagger/OpenAPI disabled when `ENVIRONMENT=production`; `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY` (`SAMEORIGIN` scoped strictly to `/resume/view`), `Referrer-Policy`, `Permissions-Policy`, `server_tokens off`. |
| **A07 Identification & Auth Failures** | Login throttling (`429 Retry-After`), double-submit `csrf_token` (`X-CSRF-Token`) validation for cookie-authenticated mutations, token type enforcement (`access` vs `refresh`). |
| **A09 Security Logging & Failures** | Structured JSON logging (`app/core/logging.py`); global exception handler returns generic error JSON with zero stack traces, SQL errors, or internal paths. |

---

## 3. Production Hardening Implemented & Operational Requirements

1. **Managed TLS & Secrets Injection (`docker-compose.prod.yml`):**
   - `docker-compose.prod.yml` enables `infra/nginx/nginx.conf` (TLS 1.2/1.3, `/.well-known/acme-challenge/` ACME challenge, and a `certbot` auto-renewal sidecar).
   - `backend/app/core/config.py` loads `JWT_SECRET_KEY_FILE`, `DATABASE_URL_FILE`, `SMTP_PASSWORD_FILE`, and `BOOTSTRAP_ADMIN_PASSWORD_FILE` from `/run/secrets/*` (compatible with Docker Secrets, Kubernetes CSI, and Vault/AWS Secrets Manager mounts) and blocks production startup if placeholder secrets, `COOKIE_SECURE=false`, or SQLite are detected.
   - **External requirement:** Provision a real domain/DNS record and obtain live certificates via Certbot, Cloudflare Origin CA, or AWS ACM on your cloud host.
2. **Edge WAF & DDoS Protection (`infra/nginx/nginx.conf` & `infra/terraform/cloudflare_waf.tf`):**
   - Nginx enforces per-IP connection limits (`limit_conn`), L7 rate limits (`limit_req` on `/api/`, `/api/v1/contact`, and `/api/v1/auth/login`), short body/header timeouts, and optional `CF-Connecting-IP` restoration (`infra/nginx/cloudflare_realip.conf` + `TRUST_CLOUDFLARE_IP=true`).
   - `infra/terraform/cloudflare_waf.tf` provides declarative Terraform rules for Cloudflare Strict SSL, Always Use HTTPS, TLS 1.2+, WebSockets, and edge rate-limiting.
   - **External requirement:** Apply the Terraform stack with your Cloudflare Zone ID and API token to activate cloud L3/L4 DDoS mitigation in front of your origin IP.
3. **Encrypted Database Backups (`infra/scripts/backup_postgres.sh` & `docker-compose.prod.yml`):**
   - `docker-compose.prod.yml` initializes PostgreSQL with `--data-checksums` and runs a `postgres-backup` cron sidecar (`0 2 * * *`) executing `backup_postgres.sh` with AES-256-CBC PBKDF2 encryption (`BACKUP_ENCRYPTION_KEY_FILE`).
   - **External requirement:** Replicate encrypted backups off-host to encrypted object storage (S3/GCS with KMS) and enable cloud disk encryption at rest.
4. **Continuous Dependency & Static Security Auditing (`.github/workflows/ci.yml`):**
   - CI runs `npm audit --audit-level=moderate`, `pip-audit -r requirements.txt`, and `bandit -r app -ll` on every push, pull request, and weekly Monday cron schedule (`0 6 * * 1`).
