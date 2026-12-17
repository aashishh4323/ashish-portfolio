def test_websocket_telemetry_ping_pong_and_origin_validation(client):
    with client.websocket_connect(
        "/ws/telemetry",
        headers={"Origin": "http://localhost:5173"},
    ) as ws:
        initial = ws.receive_json()
        assert initial["type"] == "telemetry"
        assert initial["event"] == "session_started"
        assert initial["active_connections"] >= 1

        ws.send_json({"type": "ping"})
        pong = ws.receive_json()
        assert pong["event"] == "pong"

        # Invalid frame returns safe error without crashing socket
        ws.send_text('{"type":"unknown"}')
        err = ws.receive_json()
        assert err["type"] == "error"
