from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.config import get_settings
from app.core.security import hash_password
from app.models.portfolio import FeatureFlag, Project
from app.models.user import User, UserRole

INITIAL_PROJECTS = [
    {
        "slug": "guard-x",
        "title": "Guard-X: AI-Powered Surveillance System",
        "category": "AI/ML & Defence",
        "description": (
            "Real-time AI-powered surveillance system combining YOLOv8 human detection, "
            "drone-based monitoring, JWT authentication, and 2-role RBAC. Awarded a "
            "Rs. 50,000 Defence Research Grant from the Indian Army."
        ),
        "highlights": [
            "React.js dashboard and FastAPI REST API for image/video inference and drone monitoring",
            "JWT authentication and RBAC for operators and administrators",
            "YOLOv8 human detection optimized with PyTorch/OpenCV",
            "Awarded Rs. 50,000 Defence Research Grant from the Indian Army",
        ],
        "tech_stack": ["React.js", "FastAPI", "Python", "PyTorch", "YOLOv8", "OpenCV"],
        "github_url": "https://github.com/aashishh4323/Guard-X",
        "featured": True,
        "sort_order": 1,
    },
    {
        "slug": "lemon-leaf-disease-detection",
        "title": "Lemon Leaf Disease Classification and Detection",
        "category": "Computer Vision",
        "description": (
            "Research-oriented agricultural computer vision pipeline evaluating ConvNeXtV2 "
            "(99.26% validation accuracy, 99.06% macro F1) and YOLOv26n (91.65% mAP@50)."
        ),
        "highlights": [
            "Co-authored research manuscript evaluating ConvNeXtV2 and YOLOv26n",
            "99.26% validation accuracy and 99.06% macro F1-score",
            "91.65% mAP@50 with manual bounding-box annotation and augmentation",
        ],
        "tech_stack": ["PyTorch", "ConvNeXtV2", "YOLOv26n", "FastAPI", "React.js"],
        "github_url": "https://github.com/aashishh4323/lemon-disease-detection",
        "featured": True,
        "sort_order": 2,
    },
    {
        "slug": "dealflow360",
        "title": "DealFlow360: Autonomous Deal Governance",
        "category": "Full-Stack SaaS",
        "description": (
            "Intelligent Sales Operations & Autonomous Deal Governance Platform built with "
            "Next.js, React, TypeScript, Vite, Prisma, PostgreSQL, and Google Gemini."
        ),
        "highlights": [
            "Type-safe Next.js + TypeScript + Prisma + PostgreSQL architecture",
            "Autonomous deal governance workflows integrated with Google Gemini",
        ],
        "tech_stack": ["Next.js", "React", "TypeScript", "Vite", "Prisma", "PostgreSQL", "Gemini"],
        "github_url": "https://github.com/aashishh4323/DealFlow360",
        "featured": True,
        "sort_order": 3,
    },
    {
        "slug": "transitops",
        "title": "Smart Transport Operations Platform (TransitOps)",
        "category": "Full-Stack SaaS",
        "description": (
            "Logistics and fleet management platform streamlining fleet tracking, driver "
            "assignments, trip dispatching, maintenance scheduling, and RBAC governance."
        ),
        "highlights": [
            "Strict business rules and Role-Based Access Control (RBAC)",
            "End-to-end Zod + Prisma + PostgreSQL validation",
        ],
        "tech_stack": ["Next.js", "React", "TypeScript", "Tailwind CSS", "Prisma", "PostgreSQL", "Zod"],
        "github_url": "https://github.com/aashishh4323/Smart-Transport-Operations-Platform-",
        "featured": True,
        "sort_order": 4,
    },
]

INITIAL_FLAGS = [
    ("realtime_telemetry", True, "Enable live WebSocket server health & connection count"),
    ("github_live_sync", True, "Fetch and cache public repositories via GitHub REST API"),
    ("contact_email_alerts", True, "Deliver SMTP notifications when configured"),
]


async def seed_initial_data(db: AsyncSession) -> None:
    settings = get_settings()

    existing_projects = (await db.execute(select(Project.slug))).scalars().all()
    existing_slugs = set(existing_projects)
    for item in INITIAL_PROJECTS:
        if item["slug"] not in existing_slugs:
            db.add(Project(**item))

    existing_flags = (await db.execute(select(FeatureFlag.key))).scalars().all()
    flag_keys = set(existing_flags)
    for key, enabled, desc in INITIAL_FLAGS:
        if key not in flag_keys:
            db.add(FeatureFlag(key=key, enabled=enabled, description=desc))

    if settings.bootstrap_admin_email and settings.bootstrap_admin_password:
        existing_admin = (
            await db.execute(select(User).where(User.email == settings.bootstrap_admin_email))
        ).scalar_one_or_none()
        if existing_admin is None:
            db.add(
                User(
                    email=settings.bootstrap_admin_email,
                    full_name="Ashish Kumar",
                    password_hash=hash_password(settings.bootstrap_admin_password),
                    role=UserRole.ADMIN,
                    is_active=True,
                )
            )

    await db.commit()
