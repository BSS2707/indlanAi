import os
from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    PROJECT_NAME: str = "IndLan AI"
    PROJECT_VERSION: str = "1.0.0"
    CREATOR: str = "Bhavya S Solanki"
    COMPANY: str = "IndLan Technologies"

    SECRET_KEY: str = os.getenv("SECRET_KEY", "change-me-in-production")
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24 * 7

    # Database
    DATABASE_URL: str = os.getenv("DATABASE_URL", "sqlite:///./indlan.db")

    # OpenAI-compatible AI API configuration (Groq or other provider)
    AI_API_BASE_URL: str = os.getenv("AI_API_BASE_URL", "https://api.groq.com/openai/v1")
    AI_API_KEY: str = os.getenv("AI_API_KEY") or os.getenv("GROQ_API_KEY", "")
    DEFAULT_MODEL: str = os.getenv("DEFAULT_MODEL", "qwen/qwen3.8-27b")
    SECONDARY_MODEL: str = os.getenv("SECONDARY_MODEL", "openai/gpt-oss-20b")
    OPTIONAL_MODEL: str = os.getenv("OPTIONAL_MODEL", "qwen/qwen3.8-27b")
    MAX_TOKENS: int = int(os.getenv("MAX_TOKENS", "1000"))

    ALLOWED_ORIGINS: list = os.getenv("ALLOWED_ORIGINS", "*").split(",")

    class Config:
        case_sensitive = True
        env_file = ".env"
        extra = "ignore"

settings = Settings()
