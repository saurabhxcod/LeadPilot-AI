from typing import Optional
from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    PROJECT_NAME: str = "LeadPilot AI"
    API_V1_STR: str = "/api/v1"
<<<<<<< HEAD

    DATABASE_URL: str = "sqlite:///./db.sqlite3"

    SECRET_KEY: str = "change-this-in-production"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24 * 7

    GEMINI_API_KEY: Optional[str] = None

    GOOGLE_SHEETS_SPREADSHEET_ID: Optional[str] = None
    GOOGLE_SHEETS_SERVICE_ACCOUNT_INFO: Optional[str] = None

    WHATSAPP_PHONE_NUMBER_ID: Optional[str] = None
    WHATSAPP_ACCESS_TOKEN: Optional[str] = None
    WHATSAPP_BUSINESS_ACCOUNT_ID: Optional[str] = None
    WHATSAPP_VERIFY_TOKEN: str = "leadpilot_verify_token"

=======
    
    # Database URL: defaults to local sqlite for ease of development, but supports Postgres
    DATABASE_URL: str = "sqlite:///./db.sqlite3"
    
    # Security
    SECRET_KEY: str = "39cde9f2db4c8bc389d4fb9a6e60b45ad8b9a1122a2bf8546b2b737158766150"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24 * 7  # 7 days
    
    # Google Gemini API
    GEMINI_API_KEY: Optional[str] = None
    
    # Google Sheets Integration
    GOOGLE_SHEETS_SPREADSHEET_ID: Optional[str] = None
    GOOGLE_SHEETS_SERVICE_ACCOUNT_INFO: Optional[str] = None  # JSON string
    
    # WhatsApp Meta Cloud API
    WHATSAPP_PHONE_NUMBER_ID: Optional[str] = None
    WHATSAPP_ACCESS_TOKEN: Optional[str] = None
    WHATSAPP_VERIFY_TOKEN: str = "leadpilot_verify_token"
    
    # Email SMTP Settings
>>>>>>> origin/main
    SMTP_HOST: Optional[str] = None
    SMTP_PORT: int = 587
    SMTP_USER: Optional[str] = None
    SMTP_PASSWORD: Optional[str] = None
    EMAILS_FROM_EMAIL: str = "info@leadpilot.ai"
    EMAILS_FROM_NAME: str = "LeadPilot AI"
<<<<<<< HEAD

    WHATSAPP_SIMULATION_MODE: bool = True

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
=======
    
    # WhatsApp Simulation Mode
    WHATSAPP_SIMULATION_MODE: bool = True

    model_config = SettingsConfigDict(
        env_file=".env", 
        env_file_encoding="utf-8", 
>>>>>>> origin/main
        extra="ignore"
    )

settings = Settings()
