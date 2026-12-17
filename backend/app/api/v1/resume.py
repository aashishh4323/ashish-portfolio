from pathlib import Path

from fastapi import APIRouter, HTTPException, status
from fastapi.responses import FileResponse

router = APIRouter(prefix="/resume", tags=["Resume"])

RESUME_PATH = Path(__file__).resolve().parents[2] / "assets" / "Ashish_Kumar_Resume.pdf"
RESUME_FILENAME = "Ashish_Kumar_Resume.pdf"


def _ensure_resume_exists() -> Path:
    if not RESUME_PATH.is_file():
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Resume document is not available.",
        )
    return RESUME_PATH


@router.get("/view")
async def view_resume() -> FileResponse:
    path = _ensure_resume_exists()
    return FileResponse(
        path=path,
        media_type="application/pdf",
        headers={
            "Content-Disposition": f'inline; filename="{RESUME_FILENAME}"',
            "X-Content-Type-Options": "nosniff",
            "Cache-Control": "public, max-age=3600",
        },
    )


@router.get("/download")
async def download_resume() -> FileResponse:
    path = _ensure_resume_exists()
    return FileResponse(
        path=path,
        media_type="application/pdf",
        filename=RESUME_FILENAME,
        headers={
            "Content-Disposition": f'attachment; filename="{RESUME_FILENAME}"',
            "X-Content-Type-Options": "nosniff",
            "Cache-Control": "public, max-age=3600",
        },
    )
