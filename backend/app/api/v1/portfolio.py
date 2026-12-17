from fastapi import APIRouter, Depends
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.rate_limit import enforce_rate_limit
from app.db.session import get_db
from app.models.portfolio import Project
from app.schemas.portfolio import GitHubReposResponse, ProjectOut
from app.services.github_service import get_public_repos

router = APIRouter(tags=["Portfolio"])


@router.get("/projects", response_model=list[ProjectOut])
async def list_projects(db: AsyncSession = Depends(get_db)) -> list[ProjectOut]:
    rows = (
        await db.execute(select(Project).order_by(Project.sort_order.asc(), Project.id.asc()))
    ).scalars().all()
    return [
        ProjectOut(
            slug=row.slug,
            title=row.title,
            category=row.category,
            description=row.description,
            highlights=row.highlights,
            tech_stack=row.tech_stack,
            github_url=row.github_url,
            featured=row.featured,
        )
        for row in rows
    ]


@router.get(
    "/github/repos",
    response_model=GitHubReposResponse,
    dependencies=[Depends(enforce_rate_limit("github", limit=30, window_seconds=60))],
)
async def list_github_repositories() -> GitHubReposResponse:
    source, repos = await get_public_repos()
    return GitHubReposResponse(source=source, repos=repos)
