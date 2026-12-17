from fastapi import APIRouter, Depends
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.api.v1.auth import require_admin
from app.db.session import get_db
from app.models.contact import ContactSubmission
from app.models.portfolio import FeatureFlag
from app.models.user import User
from app.schemas.contact import ContactAdminItem

router = APIRouter(prefix="/admin", tags=["Admin"])


@router.get("/contacts", response_model=list[ContactAdminItem])
async def list_contact_submissions(
    _: User = Depends(require_admin),
    db: AsyncSession = Depends(get_db),
) -> list[ContactAdminItem]:
    rows = (
        await db.execute(
            select(ContactSubmission).order_by(ContactSubmission.created_at.desc()).limit(100)
        )
    ).scalars().all()
    return [
        ContactAdminItem(
            id=row.id,
            name=row.name,
            email=row.email,
            subject=row.subject,
            message=row.message,
            email_delivered=row.email_delivered,
            status=row.status,
            created_at=row.created_at.isoformat(),
        )
        for row in rows
    ]


@router.get("/feature-flags")
async def list_feature_flags(
    _: User = Depends(require_admin),
    db: AsyncSession = Depends(get_db),
) -> list[dict[str, object]]:
    flags = (await db.execute(select(FeatureFlag).order_by(FeatureFlag.key.asc()))).scalars().all()
    return [
        {"key": f.key, "enabled": f.enabled, "description": f.description}
        for f in flags
    ]
