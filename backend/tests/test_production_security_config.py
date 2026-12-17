import pytest

from app.core.config import Settings


def test_file_based_secrets_override_env_values(tmp_path):
    jwt_file = tmp_path / "jwt.txt"
    jwt_file.write_text("x" * 48 + "\n", encoding="utf-8")

    db_file = tmp_path / "db.txt"
    db_file.write_text("postgresql+asyncpg://user:pass@postgres:5432/portfolio", encoding="utf-8")

    settings = Settings(
        environment="production",
        cookie_secure=True,
        jwt_secret_key_file=str(jwt_file),
        database_url_file=str(db_file),
    )
    assert settings.jwt_secret_key == "x" * 48
    assert settings.database_url.startswith("postgresql+asyncpg://")
    settings.validate_production_readiness()


def test_production_guard_blocks_insecure_config():
    weak_secret = Settings(
        environment="production",
        cookie_secure=True,
        database_url="postgresql+asyncpg://user:pass@postgres:5432/portfolio",
        jwt_secret_key="replace_with_cryptographically_random_secret",
    )
    with pytest.raises(RuntimeError, match="JWT_SECRET_KEY"):
        weak_secret.validate_production_readiness()

    insecure_cookie = Settings(
        environment="production",
        cookie_secure=False,
        database_url="postgresql+asyncpg://user:pass@postgres:5432/portfolio",
        jwt_secret_key="a" * 48,
    )
    with pytest.raises(RuntimeError, match="COOKIE_SECURE"):
        insecure_cookie.validate_production_readiness()

    sqlite_in_prod = Settings(
        environment="production",
        cookie_secure=True,
        database_url="sqlite+aiosqlite:///./portfolio.db",
        jwt_secret_key="a" * 48,
    )
    with pytest.raises(RuntimeError, match="SQLite"):
        sqlite_in_prod.validate_production_readiness()
