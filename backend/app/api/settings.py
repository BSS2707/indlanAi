from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.api.auth import get_current_user
from app.models.models import User, UserSettings
from app.schemas.schemas import SettingsOut, SettingsUpdate
from app.services.ollama_service import ai_service

router = APIRouter(prefix="/api/settings", tags=["Settings"])

@router.get("", response_model=SettingsOut)
def get_settings(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    settings = db.query(UserSettings).filter(UserSettings.user_id == current_user.id).first()
    if not settings:
        settings = UserSettings(user_id=current_user.id)
        db.add(settings)
        db.commit()
        db.refresh(settings)
    return settings

@router.put("", response_model=SettingsOut)
def update_settings(
    settings_in: SettingsUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    settings = db.query(UserSettings).filter(UserSettings.user_id == current_user.id).first()
    if not settings:
        settings = UserSettings(user_id=current_user.id)
        db.add(settings)

    if settings_in.default_model is not None:
        settings.default_model = settings_in.default_model
    if settings_in.system_prompt is not None:
        settings.system_prompt = settings_in.system_prompt
    if settings_in.temperature is not None:
        settings.temperature = settings_in.temperature
    if settings_in.top_p is not None:
        settings.top_p = settings_in.top_p
    if settings_in.language is not None:
        settings.language = settings_in.language

    db.commit()
    db.refresh(settings)
    return settings

@router.get("/models")
async def get_available_models():
    """Fetch available AI models and connection status."""
    is_healthy = await ai_service.check_health()
    installed = await ai_service.list_installed_models() if is_healthy else []
    
    return {
        "ai_online": is_healthy,
        "models": installed,
        "recommended": [
            "llama-3.3-70b-versatile",
            "llama-3.1-8b-instant",
            "qwen/qwen3-32b",
        ]
    }
