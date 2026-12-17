from fastapi import APIRouter, Depends, HTTPException, Request, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.config import get_settings
from app.core.logging import logger
from app.core.rate_limit import enforce_rate_limit, extract_client_ip
from app.db.session import get_db
from app.models.contact import ContactSubmission
from app.schemas.contact import ContactCreateRequest, ContactCreateResponse
from app.services.email_service import deliver_contact_email
from app.ws.manager import ws_manager

router = APIRouter(tags=["Contact"])
settings = get_settings()


@router.post(
    "/contact",
    response_model=ContactCreateResponse,
    status_code=status.HTTP_201_CREATED,
    dependencies=[
        Depends(
            enforce_rate_limit(
                "contact",
                limit=settings.rate_limit_contact_per_hour,
                window_seconds=3600,
            )
        )
    ],
)
async def submit_contact_inquiry(
    payload: ContactCreateRequest,
    request: Request,
    db: AsyncSession = Depends(get_db),
) -> ContactCreateResponse:
    # Automated spam bot trap
    if payload.website.strip():
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid submission.",
        )

    client_ip = extract_client_ip(request)
    user_agent = (request.headers.get("user-agent") or "")[:255]

    delivered = await deliver_contact_email(
        sender_name=payload.name,
        sender_email=str(payload.email),
        subject=payload.subject,
        message=payload.message,
    )

    submission = ContactSubmission(
        name=payload.name,
        email=str(payload.email),
        subject=payload.subject,
        message=payload.message,
        client_ip=client_ip,
        user_agent=user_agent,
        email_delivered=delivered,
        status="emailed" if delivered else "stored",
    )
    db.add(submission)
    await db.commit()
    await db.refresh(submission)

    logger.info("Contact inquiry persisted id=%s delivered=%s", submission.id, delivered)
    await ws_manager.broadcast_event("contact_received", admin_only=True)

    return ContactCreateResponse(
        id=submission.id,
        status=submission.status,
        message="Inquiry received securely. Thank you for reaching out!",
        delivered=delivered,
    )
