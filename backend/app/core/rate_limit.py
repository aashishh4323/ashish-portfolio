import asyncio
import time
from collections import defaultdict, deque

from fastapi import HTTPException, Request, status

from app.core.config import get_settings

try:
    from redis.asyncio import Redis
except ImportError:  # pragma: no cover
    Redis = None  # type: ignore


class SlidingWindowRateLimiter:
    """Redis-backed sliding-window rate limiter with thread-safe in-memory fallback."""

    def __init__(self) -> None:
        self._memory_windows: dict[str, deque[float]] = defaultdict(deque)
        self._lock = asyncio.Lock()
        self.redis: Redis | None = None

    def set_redis(self, client: Redis | None) -> None:
        self.redis = client

    async def check(self, key: str, limit: int, window_seconds: int) -> tuple[bool, int]:
        now = time.time()
        window_start = now - window_seconds

        if self.redis is not None:
            try:
                pipe = self.redis.pipeline()
                pipe.zremrangebyscore(key, 0, window_start)
                pipe.zcard(key)
                pipe.zadd(key, {f"{now}-{id(pipe)}": now})
                pipe.expire(key, window_seconds)
                _, current_count, _, _ = await pipe.execute()
                if int(current_count) >= limit:
                    return False, window_seconds
                return True, 0
            except Exception:
                # Fall back gracefully if Redis is transiently unreachable
                pass

        async with self._lock:
            q = self._memory_windows[key]
            while q and q[0] <= window_start:
                q.popleft()
            if len(q) >= limit:
                retry_after = max(1, int(window_seconds - (now - q[0])))
                return False, retry_after
            q.append(now)
            return True, 0


rate_limiter = SlidingWindowRateLimiter()


def extract_client_ip(request: Request) -> str:
    if get_settings().trust_cloudflare_ip:
        cf_ip = request.headers.get("cf-connecting-ip")
        if cf_ip:
            return cf_ip.strip()
    forwarded = request.headers.get("x-forwarded-for")
    if forwarded:
        return forwarded.split(",")[0].strip()
    if request.client and request.client.host:
        return request.client.host
    return "unknown"


def enforce_rate_limit(scope: str, limit: int, window_seconds: int):
    async def _dependency(request: Request) -> None:
        ip = extract_client_ip(request)
        allowed, retry_after = await rate_limiter.check(
            key=f"rl:{scope}:{ip}",
            limit=limit,
            window_seconds=window_seconds,
        )
        if not allowed:
            raise HTTPException(
                status_code=status.HTTP_429_TOO_MANY_REQUESTS,
                detail="Rate limit exceeded. Please try again later.",
                headers={"Retry-After": str(retry_after)},
            )

    return _dependency
