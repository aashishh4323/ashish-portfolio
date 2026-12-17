import os
import tempfile

import pytest
from fastapi.testclient import TestClient

# Configure isolated test environment BEFORE importing app
_tmp_db = tempfile.NamedTemporaryFile(suffix=".db", delete=False)
_tmp_db.close()

os.environ["ENVIRONMENT"] = "development"
os.environ["DATABASE_URL"] = f"sqlite+aiosqlite:///{_tmp_db.name}"
os.environ["REDIS_URL"] = ""
os.environ["JWT_SECRET_KEY"] = "test-only-super-secret-key-at-least-32-chars-long"
os.environ["BOOTSTRAP_ADMIN_EMAIL"] = "admin@example.com"
os.environ["BOOTSTRAP_ADMIN_PASSWORD"] = "StrongTestPass!234"
os.environ["RATE_LIMIT_CONTACT_PER_HOUR"] = "3"
os.environ["RATE_LIMIT_LOGIN_PER_15M"] = "3"

from app.core.rate_limit import rate_limiter  # noqa: E402
from app.main import create_app  # noqa: E402


@pytest.fixture(autouse=True)
def reset_rate_limits():
    rate_limiter._memory_windows.clear()
    yield
    rate_limiter._memory_windows.clear()


@pytest.fixture(scope="module")
def client():
    app = create_app()
    with TestClient(app) as test_client:
        yield test_client
