import logging
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.core.database import engine, Base
from app.api.api import api_router

<<<<<<< HEAD
=======
# Setup logger configuration
>>>>>>> origin/main
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(name)s: %(message)s"
)
logger = logging.getLogger(__name__)

<<<<<<< HEAD
try:
    logger.info("Initializing database tables...")
    Base.metadata.create_all(bind=engine)
    logger.info("Database tables synchronized.")
=======
# Auto-create database tables on application start for quick local development.
# In a full production CI/CD, migrations would run via Alembic.
try:
    logger.info("Initializing database tables...")
    Base.metadata.create_all(bind=engine)
    logger.info("Database tables successfully synchronized.")
>>>>>>> origin/main
except Exception as e:
    logger.critical(f"Failed to synchronize database tables: {e}")

app = FastAPI(
    title=settings.PROJECT_NAME,
<<<<<<< HEAD
    description="Backend API for LeadPilot AI — AI-Powered WhatsApp CRM & Lead Automation Platform",
=======
    description="Backend API for LeadPilot AI - AI-Powered WhatsApp CRM & Lead Automation Platform",
>>>>>>> origin/main
    version="1.0.0",
    openapi_url=f"{settings.API_V1_STR}/openapi.json"
)

<<<<<<< HEAD
origins = [
    "http://localhost:5173",
    "http://localhost:5174",
    "http://localhost:5175",
    "http://127.0.0.1:5173",
    "http://127.0.0.1:5174",
    "http://127.0.0.1:5175",
    "http://localhost:3000",
    "https://leadpilot-ai.vercel.app",
=======
# CORS configuration - Allow access from React 19 Frontend
origins = [
    "http://localhost:5173",  # Standard Vite Dev Server
    "http://localhost:3000",
    "https://leadpilot-ai.vercel.app",  # Production Vercel deploy
>>>>>>> origin/main
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
<<<<<<< HEAD
    allow_origin_regex=r"https?://(localhost|127\.0\.0\.1)(:\d+)?",
=======
>>>>>>> origin/main
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

<<<<<<< HEAD
=======
# Include API Router
>>>>>>> origin/main
app.include_router(api_router, prefix=settings.API_V1_STR)

@app.get("/")
def root_health_check():
    return {
        "status": "online",
        "project": settings.PROJECT_NAME,
        "version": "1.0.0",
        "documentation": "/docs"
    }
