import asyncio
import json

from fastapi import APIRouter, WebSocket, WebSocketDisconnect, status
from pydantic import ValidationError

from app.core.config import get_settings
from app.core.rate_limit import rate_limiter
from app.core.security import decode_token
from app.schemas.ws import WSClientMessage
from app.ws.manager import ws_manager

ws_router = APIRouter()


def _is_origin_allowed(origin: str | None) -> bool:
    settings = get_settings()
    if not origin:
        # Allow non-browser test clients in dev/staging; browsers always send Origin
        return not settings.is_production
    normalized = origin.rstrip("/")
    return normalized in settings.origins_list


@ws_router.websocket("/ws/telemetry")
async def telemetry_socket(websocket: WebSocket) -> None:
    origin = websocket.headers.get("origin")
    if not _is_origin_allowed(origin):
        await websocket.close(code=status.WS_1008_POLICY_VIOLATION)
        return

    client_ip = websocket.client.host if websocket.client else "unknown"
    allowed, _ = await rate_limiter.check(f"rl:ws-connect:{client_ip}", limit=30, window_seconds=60)
    if not allowed:
        await websocket.close(code=status.WS_1013_TRY_AGAIN_LATER)
        return

    is_admin = False
    access_cookie = websocket.cookies.get("access_token")
    if access_cookie:
        try:
            payload = decode_token(access_cookie, expected_type="access")
            is_admin = payload.get("role") == "admin"
        except Exception:
            is_admin = False

    accepted = await ws_manager.connect(websocket, is_admin=is_admin)
    if not accepted:
        await websocket.close(code=status.WS_1013_TRY_AGAIN_LATER)
        return

    try:
        await ws_manager.send_telemetry(websocket, event="session_started")
        while True:
            try:
                raw = await asyncio.wait_for(websocket.receive_text(), timeout=65.0)
            except asyncio.TimeoutError:
                await ws_manager.send_telemetry(websocket, event="heartbeat")
                continue

            if len(raw) > 512:
                await websocket.close(code=status.WS_1009_MESSAGE_TOO_BIG)
                break

            msg_allowed, _ = await rate_limiter.check(
                f"rl:ws-msg:{client_ip}", limit=40, window_seconds=60
            )
            if not msg_allowed:
                await websocket.close(code=status.WS_1008_POLICY_VIOLATION)
                break

            try:
                parsed = WSClientMessage.model_validate(json.loads(raw))
            except (json.JSONDecodeError, ValidationError):
                await websocket.send_text(json.dumps({"type": "error", "detail": "Invalid frame"}))
                continue

            if parsed.type == "ping":
                await ws_manager.send_telemetry(websocket, event="pong")
            elif parsed.type == "subscribe":
                await ws_manager.send_telemetry(websocket, event="subscribed")
    except WebSocketDisconnect:
        pass
    finally:
        await ws_manager.disconnect(websocket)
