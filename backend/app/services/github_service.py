import json
import time
from typing import Any

import httpx

from app.core.config import get_settings
from app.core.logging import logger
from app.core.rate_limit import rate_limiter

# Verified snapshot fallback matching https://github.com/aashishh4323 (used only if GitHub API is unreachable)
VERIFIED_FALLBACK_REPOS: list[dict[str, Any]] = [
    {
        "name": "DealFlow360",
        "description": "Intelligent Sales Operations & Autonomous Deal Governance Platform",
        "language": "TypeScript",
        "stargazers_count": 0,
        "forks_count": 0,
        "html_url": "https://github.com/aashishh4323/DealFlow360",
        "pushed_at": "2026-09-06T00:00:00Z",
        "topics": ["nextjs", "typescript", "prisma", "postgresql", "gemini"],
    },
    {
        "name": "Guard-X",
        "description": "AI-Powered Surveillance System with YOLOv8 human detection, FastAPI & RBAC",
        "language": "JavaScript",
        "stargazers_count": 0,
        "forks_count": 0,
        "html_url": "https://github.com/aashishh4323/Guard-X",
        "pushed_at": "2026-08-23T00:00:00Z",
        "topics": ["yolov8", "fastapi", "react", "pytorch", "opencv"],
    },
    {
        "name": "Smart-Transport-Operations-Platform-",
        "description": "TransitOps — Logistics & Fleet Operations Platform with RBAC and PostgreSQL",
        "language": "TypeScript",
        "stargazers_count": 0,
        "forks_count": 1,
        "html_url": "https://github.com/aashishh4323/Smart-Transport-Operations-Platform-",
        "pushed_at": "2026-07-12T00:00:00Z",
        "topics": ["nextjs", "typescript", "tailwindcss", "prisma", "zod"],
    },
    {
        "name": "lemon-disease-detection",
        "description": "Lemon Leaf Disease Classification & Detection pipeline with ConvNeXtV2 & YOLO",
        "language": "Jupyter Notebook",
        "stargazers_count": 0,
        "forks_count": 0,
        "html_url": "https://github.com/aashishh4323/lemon-disease-detection",
        "pushed_at": "2026-06-10T00:00:00Z",
        "topics": ["pytorch", "computer-vision", "fastapi", "react"],
    },
    {
        "name": "E-commerce-Api-with-FastApi",
        "description": "Structured E-commerce REST API built with FastAPI, Pydantic, and modular services",
        "language": "Python",
        "stargazers_count": 0,
        "forks_count": 0,
        "html_url": "https://github.com/aashishh4323/E-commerce-Api-with-FastApi",
        "pushed_at": "2026-03-18T00:00:00Z",
        "topics": ["fastapi", "python", "rest-api"],
    },
]

_memory_cache: dict[str, Any] = {"expires_at": 0.0, "repos": None}


async def get_public_repos() -> tuple[str, list[dict[str, Any]]]:
    settings = get_settings()
    cache_key = f"github:repos:{settings.github_username}"

    if rate_limiter.redis is not None:
        try:
            cached = await rate_limiter.redis.get(cache_key)
            if cached:
                return "redis-cache", json.loads(cached)
        except Exception:
            pass

    now = time.time()
    if _memory_cache["repos"] is not None and now < _memory_cache["expires_at"]:
        return "memory-cache", _memory_cache["repos"]

    url = f"https://api.github.com/users/{settings.github_username}/repos"
    try:
        async with httpx.AsyncClient(timeout=6.0) as client:
            resp = await client.get(
                url,
                params={"per_page": 30, "sort": "pushed"},
                headers={
                    "Accept": "application/vnd.github+json",
                    "User-Agent": "ashish-portfolio-api",
                },
            )
            resp.raise_for_status()
            raw_repos = resp.json()

        cleaned = [
            {
                "name": r["name"],
                "description": r.get("description"),
                "language": r.get("language"),
                "stargazers_count": int(r.get("stargazers_count", 0)),
                "forks_count": int(r.get("forks_count", 0)),
                "html_url": r["html_url"],
                "pushed_at": r.get("pushed_at", ""),
                "topics": r.get("topics") or [],
            }
            for r in raw_repos
            if not r.get("private") and r.get("name") != settings.github_username
        ]

        if rate_limiter.redis is not None:
            try:
                await rate_limiter.redis.setex(
                    cache_key,
                    settings.github_cache_ttl_seconds,
                    json.dumps(cleaned),
                )
            except Exception:
                pass

        _memory_cache["repos"] = cleaned
        _memory_cache["expires_at"] = now + settings.github_cache_ttl_seconds
        return "github-live", cleaned
    except Exception as exc:
        logger.warning("GitHub API fetch failed, using verified snapshot: %s", type(exc).__name__)
        return "verified-snapshot", VERIFIED_FALLBACK_REPOS
