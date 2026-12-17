import os
import secrets
from functools import lru_cache
from pathlib import Path
from typing import Literal

from pydantic import Field, field_validator, model_validator
from pydantic_settings import BaseSettings, SettingsConfigDict

_PLACEHOLDER_PREFIXES = ("replace_with_", "change_me", "dev-secret", "changeme")


def _read_secret_file(file_path: str) -> str:
    if not file_path:
        return ""
    path = Path(file_path)
    if path.is_file():
        return path.read_text(encoding="utf-8").strip()
    return ""


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        case_sensitive=False,
        extra="ignore",
    )

    app_name: str = "Ashish Kumar Portfolio API"
    app_version: str = "1.0.0"
    environment: Literal["development", "staging", "production"] = "development"
    debug: bool = False

    api_v1_prefix: str = "/api/v1"
    max_request_body_bytes: int = 1_048_576  # 1 MiB

    # Database & Cache (supports *_FILE secret mounting from Docker/Vault/AWS Secrets Manager)
    database_url: str = "sqlite+aiosqlite:///./portfolio_dev.db"
    database_url_file: str = ""
    redis_url: str = ""

    # Security / Auth (JWT + Argon2id + Cookies)
    jwt_secret_key: str = Field(default_factory=lambda: secrets.token_urlsafe(48))
    jwt_secret_key_file: str = ""
    jwt_issuer: str = "ashish-portfolio-api"
    jwt_audience: str = "ashish-portfolio-clients"
    access_token_expire_minutes: int = 15
    refresh_token_expire_days: int = 7
    cookie_secure: bool = False  # Set True in production behind HTTPS
    cookie_samesite: Literal["lax", "strict", "none"] = "lax"

    # CORS, Origin Allowlist & Edge Proxy Trust
    allowed_origins: str = "http://localhost:5173,http://127.0.0.1:5173,http://localhost:8080"
    trust_cloudflare_ip: bool = False

    # Rate Limiting
    rate_limit_default_per_min: int = 90
    rate_limit_contact_per_hour: int = 5
    rate_limit_login_per_15m: int = 5

    # GitHub Integration
    github_username: str = "aashishh4323"
    github_cache_ttl_seconds: int = 900

    # Email Delivery (SMTP via env or *_FILE only; never hardcoded)
    smtp_host: str = ""
    smtp_port: int = 587
    smtp_username: str = ""
    smtp_password: str = ""
    smtp_password_file: str = ""
    smtp_use_tls: bool = True
    smtp_from_email: str = ""
    contact_recipient_email: str = "ashishkeshri4323@gmail.com"

    # Optional bootstrap admin (only created if explicitly set in env or *_FILE)
    bootstrap_admin_email: str = ""
    bootstrap_admin_password: str = ""
    bootstrap_admin_password_file: str = ""

    @model_validator(mode="after")
    def load_file_secrets(self) -> "Settings":
        # Allow mounted secret files (Docker secrets, Kubernetes Secrets, AWS/Vault CSI)
        file_overrides = (
            ("database_url", self.database_url_file or os.getenv("DATABASE_URL_FILE", "")),
            ("jwt_secret_key", self.jwt_secret_key_file or os.getenv("JWT_SECRET_KEY_FILE", "")),
            ("smtp_password", self.smtp_password_file or os.getenv("SMTP_PASSWORD_FILE", "")),
            (
                "bootstrap_admin_password",
                self.bootstrap_admin_password_file
                or os.getenv("BOOTSTRAP_ADMIN_PASSWORD_FILE", ""),
            ),
        )
        for attr, file_path in file_overrides:
            secret_val = _read_secret_file(file_path)
            if secret_val:
                setattr(self, attr, secret_val)

        # Normalize Railway/PaaS postgres:// or postgresql:// URLs to asyncpg driver
        if self.database_url.startswith("postgres://"):
            self.database_url = self.database_url.replace("postgres://", "postgresql+asyncpg://", 1)
        elif self.database_url.startswith("postgresql://"):
            self.database_url = self.database_url.replace("postgresql://", "postgresql+asyncpg://", 1)
        return self

    def validate_production_readiness(self) -> None:
        if not self.is_production:
            return
        lowered = self.jwt_secret_key.strip().lower()
        if len(self.jwt_secret_key.strip()) < 32 or lowered.startswith(_PLACEHOLDER_PREFIXES):
            raise RuntimeError(
                "Production startup blocked: JWT_SECRET_KEY must be >=32 random characters "
                "and injected via environment or JWT_SECRET_KEY_FILE."
            )
        if not self.cookie_secure:
            raise RuntimeError(
                "Production startup blocked: COOKIE_SECURE must be True behind HTTPS."
            )
        if self.database_url.startswith("sqlite"):
            raise RuntimeError(
                "Production startup blocked: SQLite is not permitted in production; configure PostgreSQL."
            )

    @field_validator("allowed_origins")
    @classmethod
    def normalize_origins(cls, v: str) -> str:
        return ",".join(o.strip().rstrip("/") for o in v.split(",") if o.strip())

    @property
    def origins_list(self) -> list[str]:
        return [o for o in self.allowed_origins.split(",") if o]

    @property
    def is_production(self) -> bool:
        return self.environment == "production"


@lru_cache
def get_settings() -> Settings:
    return Settings()
