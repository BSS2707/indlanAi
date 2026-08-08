import os
from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    PROJECT_NAME: str = "IndLan AI"
    PROJECT_VERSION: str = "1.0.0"
    CREATOR: str = "Bhavya S Solanki"
    COMPANY: str = "IndLan Technologies"
    
    SECRET_KEY: str = os.getenv("SECRET_KEY", "indlan_ai_super_secret_jwt_key_2026_low_hardware_optimized")
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24 * 7  # 7 Days token lifetime
    
    # Database
    DATABASE_URL: str = os.getenv("DATABASE_URL", "sqlite:///./indlan.db")
    
    # Ollama AI Configuration
    OLLAMA_BASE_URL: str = os.getenv("OLLAMA_BASE_URL", "https://trustless-stubbed-harmonics.ngrok-free.dev")
    DEFAULT_MODEL: str = "gemma:2b"
    SECONDARY_MODEL: str = "phi3:mini"
    OPTIONAL_MODEL: str = "qwen2.5:3b"
    
    # CORS
    ALLOWED_ORIGINS: list = ["*"]

    class Config:
        case_sensitive = True

settings = Settings()
