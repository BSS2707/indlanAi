from datetime import datetime
from typing import List, Optional
from pydantic import BaseModel, EmailStr, Field

# Auth Schemas
class UserCreate(BaseModel):
    username: str = Field(..., min_length=3, max_length=50)
    email: EmailStr
    password: str = Field(..., min_length=6)

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: "UserOut"

class UserOut(BaseModel):
    id: int
    username: str
    email: str
    created_at: datetime

    class Config:
        from_attributes = True

# Settings Schemas
class SettingsUpdate(BaseModel):
    default_model: Optional[str] = "llama-3.3-70b-versatile"
    system_prompt: Optional[str] = None
    temperature: Optional[float] = 0.7
    top_p: Optional[float] = 0.9
    language: Optional[str] = "en"

class SettingsOut(BaseModel):
    id: int
    user_id: int
    default_model: str
    system_prompt: str
    temperature: float
    top_p: float
    language: str

    class Config:
        from_attributes = True

# Chat Schemas
class MessageCreate(BaseModel):
    session_id: Optional[str] = None
    prompt: str
    model: Optional[str] = "llama-3.3-70b-versatile"

class ChatMessageOut(BaseModel):
    id: int
    session_id: str
    role: str
    content: str
    created_at: datetime

    class Config:
        from_attributes = True

class ChatSessionOut(BaseModel):
    id: str
    title: str
    model_used: str
    created_at: datetime
    updated_at: datetime
    messages: List[ChatMessageOut] = []

    class Config:
        from_attributes = True

class ChatSessionSimple(BaseModel):
    id: str
    title: str
    model_used: str
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True

Token.model_rebuild()
