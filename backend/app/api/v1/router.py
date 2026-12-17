from fastapi import APIRouter

from app.api.v1 import admin, auth, contact, health, portfolio, resume

api_v1_router = APIRouter()
api_v1_router.include_router(health.router)
api_v1_router.include_router(portfolio.router)
api_v1_router.include_router(resume.router)
api_v1_router.include_router(contact.router)
api_v1_router.include_router(auth.router)
api_v1_router.include_router(admin.router)
