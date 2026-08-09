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
    
    # AI API Configuration
    AI_API_BASE_URL: str = os.getenv("AI_API_BASE_URL", "http://localhost:11434")
    AI_API_KEY: str = os.getenv("AI_API_KEY", "647400e7f68e475893c9b71bf8b00179.wYeDJgHfCx2SQoXC0XOi_rFQ")
    DEFAULT_MODEL: str = "qwen2.5:3b"
    SECONDARY_MODEL: str = "phi3:mini"
    OPTIONAL_MODEL: str = "gemma:2b"
    
    # CORS
    ALLOWED_ORIGINS: list = ["*"]

    class Config:
        case_sensitive = True

settings = Settings()
