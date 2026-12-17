import asyncio
import json
from datetime import datetime, timezone

from fastapi import WebSocket


class ConnectionManager:
    """Manages authenticated/public WebSocket lifecycles with heartbeat & fan-out."""

    def __init__(self, max_connections: int = 200) -> None:
        self._connections: set[WebSocket] = set()
        self._admin_connections: set[WebSocket] = set()
        self._lock = asyncio.Lock()
        self.max_connections = max_connections

    @property
    def active_count(self) -> int:
        return len(self._connections)

    async def connect(self, websocket: WebSocket, is_admin: bool = False) -> bool:
        async with self._lock:
            if len(self._connections) >= self.max_connections:
                return False
            await websocket.accept()
            self._connections.add(websocket)
            if is_admin:
                self._admin_connections.add(websocket)
            return True

    async def disconnect(self, websocket: WebSocket) -> None:
        async with self._lock:
            self._connections.discard(websocket)
            self._admin_connections.discard(websocket)

    async def send_telemetry(self, websocket: WebSocket, event: str = "connected") -> None:
        payload = {
            "type": "telemetry",
            "event": event,
            "active_connections": self.active_count,
            "timestamp": datetime.now(timezone.utc).isoformat(),
        }
        await websocket.send_text(json.dumps(payload))

    async def broadcast_event(self, event: str, admin_only: bool = False) -> None:
        targets = list(self._admin_connections if admin_only else self._connections)
        if not targets:
            return
        payload = json.dumps(
            {
                "type": "telemetry",
                "event": event,
                "active_connections": self.active_count,
                "timestamp": datetime.now(timezone.utc).isoformat(),
            }
        )
        stale: list[WebSocket] = []
        for ws in targets:
            try:
                await ws.send_text(payload)
            except Exception:
                stale.append(ws)
        for ws in stale:
            await self.disconnect(ws)


ws_manager = ConnectionManager()
