from contextlib import asynccontextmanager

from fastapi import FastAPI, Request, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

try:
    from redis.asyncio import from_url as redis_from_url
except ImportError:  # pragma: no cover
    redis_from_url = None  # type: ignore

from app.api.v1.router import api_v1_router
from app.core.config import get_settings
from app.core.logging import logger
from app.core.rate_limit import rate_limiter
from app.db.session import AsyncSessionLocal, engine
from app.models import Base
from app.services.seed import seed_initial_data
from app.ws.routes import ws_router


@asynccontextmanager
async def lifespan(_: FastAPI):
    settings = get_settings()

    if settings.redis_url and redis_from_url is not None:
        try:
            client = redis_from_url(settings.redis_url, decode_responses=True)
            await client.ping()
            rate_limiter.set_redis(client)
            logger.info("Connected to Redis successfully.")
        except Exception as exc:
            logger.warning("Redis unavailable (%s); using in-memory fallback.", type(exc).__name__)
            rate_limiter.set_redis(None)

    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)

    async with AsyncSessionLocal() as session:
        await seed_initial_data(session)

    yield

    if rate_limiter.redis is not None:
        await rate_limiter.redis.aclose()
    await engine.dispose()


def create_app() -> FastAPI:
    settings = get_settings()
    settings.validate_production_readiness()

    app = FastAPI(
        title=settings.app_name,
        version=settings.app_version,
        docs_url="/docs" if not settings.is_production else None,
        redoc_url="/redoc" if not settings.is_production else None,
        openapi_url="/openapi.json" if not settings.is_production else None,
        lifespan=lifespan,
    )

    app.add_middleware(
        CORSMiddleware,
        allow_origins=settings.origins_list,
        allow_credentials=True,
        allow_methods=["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
        allow_headers=["Authorization", "Content-Type", "X-CSRF-Token"],
    )

    @app.middleware("http")
    async def request_size_and_security_headers(request: Request, call_next):
        content_length = request.headers.get("content-length")
        if content_length and content_length.isdigit():
            if int(content_length) > settings.max_request_body_bytes:
                return JSONResponse(
                    status_code=413,
                    content={"detail": "Request payload exceeds maximum allowed size."},
                )

        response = await call_next(request)

        response.headers["X-Content-Type-Options"] = "nosniff"
        response.headers["Referrer-Policy"] = "strict-origin-when-cross-origin"
        response.headers["Permissions-Policy"] = "camera=(), microphone=(), geolocation=()"

        if request.url.path.endswith("/resume/view"):
            allowed_ancestors = " ".join(["'self'", *settings.origins_list])
            response.headers["X-Frame-Options"] = "SAMEORIGIN"
            response.headers["Content-Security-Policy"] = f"frame-ancestors {allowed_ancestors}"
        else:
            response.headers["X-Frame-Options"] = "DENY"
            response.headers["Content-Security-Policy"] = (
                "default-src 'self'; "
                "img-src 'self' data: https:; "
                "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; "
                "font-src 'self' https://fonts.gstatic.com; "
                "connect-src 'self' ws: wss:; "
                "frame-ancestors 'none'"
            )

        if settings.is_production or request.headers.get("x-forwarded-proto") == "https":
            response.headers["Strict-Transport-Security"] = (
                "max-age=63072000; includeSubDomains; preload"
            )

        return response

    @app.exception_handler(Exception)
    async def safe_unhandled_exception_handler(_: Request, exc: Exception):
        logger.error("Unhandled server exception: %s", type(exc).__name__)
        return JSONResponse(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            content={"detail": "An unexpected internal error occurred."},
        )

    app.include_router(api_v1_router, prefix=settings.api_v1_prefix)
    app.include_router(ws_router)

    return app


app = create_app()
