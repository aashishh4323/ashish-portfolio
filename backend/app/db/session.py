from collections.abc import AsyncGenerator

from sqlalchemy.engine import make_url
from sqlalchemy.ext.asyncio import AsyncSession, async_sessionmaker, create_async_engine

from app.core.config import get_settings

settings = get_settings()

database_url = settings.database_url
connect_args = {}

if database_url.startswith("sqlite"):
    connect_args["check_same_thread"] = False
else:
    parsed_url = make_url(database_url)
    if parsed_url.drivername == "postgresql+asyncpg":
        query = dict(parsed_url.query)
        sslmode = query.pop("sslmode", None)
        query.pop("channel_binding", None)
        ssl = query.pop("ssl", None)
        if sslmode and not ssl:
            connect_args["ssl"] = sslmode
        elif ssl:
            connect_args["ssl"] = ssl
        database_url = parsed_url.set(query=query)

engine = create_async_engine(
    database_url,
    echo=False,
    future=True,
    pool_pre_ping=not settings.database_url.startswith("sqlite"),
    connect_args=connect_args,
)

AsyncSessionLocal = async_sessionmaker(
    bind=engine,
    class_=AsyncSession,
    expire_on_commit=False,
    autoflush=False,
)


async def get_db() -> AsyncGenerator[AsyncSession, None]:
    async with AsyncSessionLocal() as session:
        yield session
