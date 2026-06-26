from sqlalchemy import create_engine
from sqlalchemy.orm import declarative_base, sessionmaker
from app.core.config import settings

<<<<<<< HEAD
=======
# If using SQLite, we need connect_args for multithreading configuration
>>>>>>> origin/main
connect_args = {}
if settings.DATABASE_URL.startswith("sqlite"):
    connect_args = {"check_same_thread": False}

<<<<<<< HEAD
engine = create_engine(settings.DATABASE_URL, connect_args=connect_args)
=======
engine = create_engine(
    settings.DATABASE_URL,
    connect_args=connect_args
)
>>>>>>> origin/main

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
