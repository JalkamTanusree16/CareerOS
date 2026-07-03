import logging
from sqlalchemy import create_engine, event
from sqlalchemy.orm import sessionmaker, declarative_base
from app.config import settings

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("database")

engine = None

# Attempt primary connection (PostgreSQL)
try:
    if settings.DATABASE_URL.startswith("postgresql"):
        logger.info("Attempting to connect to PostgreSQL...")
        engine = create_engine(settings.DATABASE_URL)
        # Test connection quickly
        with engine.connect() as conn:
            logger.info("Connected to PostgreSQL successfully.")
    else:
        raise ValueError("DATABASE_URL is not a PostgreSQL URL")
except Exception as e:
    logger.warning(f"Could not connect to PostgreSQL: {e}. Falling back to SQLite...")
    engine = create_engine(
        settings.FALLBACK_DATABASE_URL,
        connect_args={"check_same_thread": False}
    )
    
    # Enable foreign keys for SQLite
    @event.listens_for(engine, "connect")
    def set_sqlite_pragma(dbapi_connection, connection_record):
        cursor = dbapi_connection.cursor()
        cursor.execute("PRAGMA foreign_keys=ON")
        cursor.close()

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
