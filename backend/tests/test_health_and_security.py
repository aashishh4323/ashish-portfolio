def test_health_live_and_ready(client):
    live = client.get("/api/v1/health/live")
    assert live.status_code == 200
    assert live.json()["status"] == "ok"

    ready = client.get("/api/v1/health/ready")
    assert ready.status_code == 200
    data = ready.json()
    assert data["database"] == "connected"
    assert data["status"] == "ok"


def test_security_headers_present(client):
    resp = client.get("/api/v1/health/live")
    assert resp.headers["x-content-type-options"] == "nosniff"
    assert resp.headers["x-frame-options"] == "DENY"
    assert resp.headers["referrer-policy"] == "strict-origin-when-cross-origin"
    assert "content-security-policy" in resp.headers


def test_oversized_payload_rejected(client):
    resp = client.post(
        "/api/v1/contact",
        headers={"Content-Length": str(2 * 1024 * 1024)},
        json={
            "name": "Test User",
            "email": "test@example.com",
            "subject": "Oversized check",
            "message": "This is a test payload with enough characters.",
        },
    )
    assert resp.status_code == 413


def test_cors_blocks_untrusted_origin(client):
    resp = client.options(
        "/api/v1/projects",
        headers={
            "Origin": "https://evil.attacker.example",
            "Access-Control-Request-Method": "GET",
        },
    )
    assert resp.headers.get("access-control-allow-origin") != "https://evil.attacker.example"
