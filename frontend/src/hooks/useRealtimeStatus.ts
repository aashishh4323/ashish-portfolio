import { useEffect, useRef, useState } from "react";

export type ConnectionState = "connecting" | "connected" | "offline";

export interface TelemetrySnapshot {
  state: ConnectionState;
  activeConnections: number | null;
  serverTime: string | null;
  lastEvent: string | null;
}

export function useRealtimeStatus(): TelemetrySnapshot {
  const [snapshot, setSnapshot] = useState<TelemetrySnapshot>({
    state: "connecting",
    activeConnections: null,
    serverTime: null,
    lastEvent: null,
  });
  const retryCountRef = useRef(0);

  useEffect(() => {
    let active = true;
    let ws: WebSocket | null = null;
    let heartbeatTimer: number | null = null;
    let reconnectTimer: number | null = null;

    const connect = () => {
      if (!active) return;

      const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";
      const configuredWs = import.meta.env.VITE_WS_URL;
      const wsUrl = configuredWs
        ? `${configuredWs.replace(/\/+$/, "")}/ws/telemetry`
        : `${protocol}//${window.location.host}/ws/telemetry`;

      try {
        ws = new WebSocket(wsUrl);
      } catch {
        setSnapshot((prev) => ({ ...prev, state: "offline" }));
        return;
      }

      ws.onopen = () => {
        if (!active) return;
        retryCountRef.current = 0;
        setSnapshot((prev) => ({ ...prev, state: "connected" }));
        heartbeatTimer = window.setInterval(() => {
          if (ws && ws.readyState === WebSocket.OPEN) {
            ws.send(JSON.stringify({ type: "ping" }));
          }
        }, 25000);
      };

      ws.onmessage = (event) => {
        if (!active) return;
        try {
          const payload = JSON.parse(event.data);
          if (payload.type === "telemetry" || payload.type === "pong") {
            setSnapshot({
              state: "connected",
              activeConnections:
                typeof payload.active_connections === "number"
                  ? payload.active_connections
                  : null,
              serverTime: typeof payload.timestamp === "string" ? payload.timestamp : null,
              lastEvent: typeof payload.event === "string" ? payload.event : null,
            });
          }
        } catch {
          // Ignore malformed frames safely
        }
      };

      ws.onclose = () => {
        if (!active) return;
        if (heartbeatTimer) window.clearInterval(heartbeatTimer);
        setSnapshot((prev) => ({ ...prev, state: "offline" }));
        const delay = Math.min(30000, 2000 * Math.pow(2, retryCountRef.current));
        retryCountRef.current += 1;
        reconnectTimer = window.setTimeout(connect, delay);
      };

      ws.onerror = () => {
        ws?.close();
      };
    };

    connect();

    return () => {
      active = false;
      if (heartbeatTimer) window.clearInterval(heartbeatTimer);
      if (reconnectTimer) window.clearTimeout(reconnectTimer);
      ws?.close();
    };
  }, []);

  return snapshot;
}
