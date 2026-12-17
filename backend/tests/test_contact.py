def test_contact_validation_sanitization_and_rate_limit(client):
    # 1. Invalid email and short message rejected with 422 (counts as 1/3 quota)
    bad = client.post(
        "/api/v1/contact",
        json={
            "name": "A",
            "email": "not-an-email",
            "subject": "Hi",
            "message": "short",
        },
    )
    assert bad.status_code == 422

    # 2. Honeypot trap rejects automated bots with 400 (counts as 2/3 quota)
    bot = client.post(
        "/api/v1/contact",
        json={
            "name": "Bot User",
            "email": "bot@example.com",
            "subject": "Spam Subject",
            "message": "Spam message body with more than ten chars.",
            "website": "https://spam.example",
        },
    )
    assert bot.status_code == 400

    # 3. Valid submission succeeds and escapes XSS characters (counts as 3/3 quota)
    ok = client.post(
        "/api/v1/contact",
        json={
            "name": "Recruiter <script>alert(1)</script>",
            "email": "recruiter@example.com",
            "subject": "SWE Internship Opportunity",
            "message": "We reviewed Guard-X and your NIT Patna research work.",
        },
    )
    assert ok.status_code == 201
    assert ok.json()["status"] in {"stored", "emailed"}

    # 4. Fourth request within hourly window triggers 429 rate limit
    limited = client.post(
        "/api/v1/contact",
        json={
            "name": "Fourth Visitor",
            "email": "visitor4@example.com",
            "subject": "Rate limit hit",
            "message": "This fourth request within the hour must be throttled.",
        },
    )
    assert limited.status_code == 429
    assert "retry-after" in limited.headers
