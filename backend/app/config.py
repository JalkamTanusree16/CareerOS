from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    DATABASE_URL: str = "postgresql://postgres:postgres@localhost:5432/career_os"
    FALLBACK_DATABASE_URL: str = "sqlite:///./career_os.db"
    JWT_SECRET: str = "supersecretjwtkey12345!"
    JWT_ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 120

    class Config:
        env_file = ".env"
        extra = "ignore"

settings = Settings()
