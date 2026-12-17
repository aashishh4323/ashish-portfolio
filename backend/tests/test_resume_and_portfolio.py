def test_projects_and_resume_endpoints(client):
    projects = client.get("/api/v1/projects")
    assert projects.status_code == 200
    slugs = [p["slug"] for p in projects.json()]
    assert "guard-x" in slugs
    assert "lemon-leaf-disease-detection" in slugs

    view_pdf = client.get("/api/v1/resume/view")
    assert view_pdf.status_code == 200
    assert view_pdf.headers["content-type"] == "application/pdf"
    assert 'filename="Ashish_Kumar_Resume.pdf"' in view_pdf.headers["content-disposition"]
    assert view_pdf.headers["x-frame-options"] == "SAMEORIGIN"
    assert view_pdf.content.startswith(b"%PDF")

    dl_pdf = client.get("/api/v1/resume/download")
    assert dl_pdf.status_code == 200
    assert "attachment;" in dl_pdf.headers["content-disposition"]
    assert 'filename="Ashish_Kumar_Resume.pdf"' in dl_pdf.headers["content-disposition"]
