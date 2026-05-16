import logging
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.core.database import engine, Base
from app.api.api import api_router

# Setup logger configuration
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(name)s: %(message)s"
)
logger = logging.getLogger(__name__)

# Auto-create database tables on application start for quick local development.
# In a full production CI/CD, migrations would run via Alembic.
try:
    logger.info("Initializing database tables...")
    Base.metadata.create_all(bind=engine)
    logger.info("Database tables successfully synchronized.")
except Exception as e:
    logger.critical(f"Failed to synchronize database tables: {e}")

app = FastAPI(
    title=settings.PROJECT_NAME,
    description="Backend API for LeadPilot AI - AI-Powered WhatsApp CRM & Lead Automation Platform",
    version="1.0.0",
    openapi_url=f"{settings.API_V1_STR}/openapi.json"
)

# CORS configuration - Allow access from React 19 Frontend
origins = [
    "http://localhost:5173",  # Standard Vite Dev Server
    "http://localhost:5174",  # Alternate Vite Dev Server
    "http://localhost:5175",
    "http://127.0.0.1:5173",
    "http://127.0.0.1:5174",
    "http://127.0.0.1:5175",
    "http://localhost:3000",
    "https://leadpilot-ai.vercel.app",  # Production Vercel deploy
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_origin_regex=r"https?://(localhost|127\.0\.0\.1)(:\d+)?",
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include API Router
app.include_router(api_router, prefix=settings.API_V1_STR)

@app.get("/")
def root_health_check():
    return {
        "status": "online",
        "project": settings.PROJECT_NAME,
        "version": "1.0.0",
        "documentation": "/docs"
    }
