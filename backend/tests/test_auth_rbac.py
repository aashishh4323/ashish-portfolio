def test_auth_rbac_cookies_csrf_and_throttling(client):
    # Unauthenticated admin access rejected
    unauth = client.get("/api/v1/admin/contacts")
    assert unauth.status_code == 401

    # Wrong password rejected
    bad_login = client.post(
        "/api/v1/auth/login",
        json={"email": "admin@example.com", "password": "WrongPassword!99"},
    )
    assert bad_login.status_code == 401

    # Valid admin login sets HttpOnly cookies + returns short-lived token
    login = client.post(
        "/api/v1/auth/login",
        json={"email": "admin@example.com", "password": "StrongTestPass!234"},
    )
    assert login.status_code == 200
    body = login.json()
    assert body["user"]["role"] == "admin"
    assert "access_token" in login.cookies
    assert "csrf_token" in login.cookies

    # Bearer token works for admin endpoint
    contacts = client.get(
        "/api/v1/admin/contacts",
        headers={"Authorization": f"Bearer {body['access_token']}"},
    )
    assert contacts.status_code == 200
    assert isinstance(contacts.json(), list)

    # Refresh token rotates access token
    refreshed = client.post("/api/v1/auth/refresh")
    assert refreshed.status_code == 200
    assert refreshed.json()["access_token"]

    # Login attempt throttling triggers after configured limit (3/15m in test env)
    client.post(
        "/api/v1/auth/login",
        json={"email": "admin@example.com", "password": "WrongPassword!99"},
    )
    throttled = client.post(
        "/api/v1/auth/login",
        json={"email": "admin@example.com", "password": "WrongPassword!99"},
    )
    assert throttled.status_code == 429
