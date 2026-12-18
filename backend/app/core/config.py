from functools import lru_cache

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    """Application settings loaded from environment variables."""

    APP_NAME: str = "vibely-backend"
    APP_ENV: str = "development"

    DATABASE_URL: str = "postgresql+psycopg://vibely:vibely@localhost:5432/vibely"
    REDIS_URL: str = "redis://localhost:6379/0"

    JWT_SECRET: str = "change-me"

    FRONTEND_URL: str = "http://localhost:5173"
    BACKEND_URL: str = "http://localhost:8000"

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )


@lru_cache
def get_settings() -> Settings:
    """Return cached application settings instance."""
    return Settings()


settings = get_settings()
