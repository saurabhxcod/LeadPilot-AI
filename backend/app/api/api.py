from fastapi import APIRouter
from app.api.endpoints import auth, leads, conversations, ai, sheets, whatsapp, notifications

api_router = APIRouter()

api_router.include_router(auth.router, prefix="/auth", tags=["Authentication"])
api_router.include_router(leads.router, prefix="/leads", tags=["Leads"])
api_router.include_router(conversations.router, prefix="/conversations", tags=["Conversations"])
api_router.include_router(ai.router, prefix="/ai", tags=["Gemini AI Operations"])
api_router.include_router(sheets.router, prefix="/sheets", tags=["Google Sheets Sync"])
api_router.include_router(whatsapp.router, prefix="/whatsapp", tags=["WhatsApp Integration"])
api_router.include_router(notifications.router, prefix="/notifications", tags=["Notifications"])
