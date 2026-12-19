import re
import uuid
import io
import contextlib
from typing import List, Optional
from datetime import datetime
from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.responses import StreamingResponse
from pydantic import BaseModel, Field
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.api.auth import get_optional_current_user
from app.models.models import User, ChatSession, ChatMessage, UserSettings
from app.schemas.schemas import ChatSessionOut, ChatSessionSimple, MessageCreate
from app.services.ollama_service import ai_service, INDLAN_SYSTEM_PROMPT
from app.services.web_service import web_service

router = APIRouter(prefix="/api/chat", tags=["Chat"])


class IndLanExecuteRequest(BaseModel):
    code: str = Field(..., min_length=1, max_length=100_000)


class IndLanExecuteResponse(BaseModel):
    stdout: str
    ok: bool
    error: Optional[str] = None


@router.post("/execute", response_model=IndLanExecuteResponse)
async def execute_indlan(request: IndLanExecuteRequest):
    """Execute official IndLan source using the IndLan Python API."""
    try:
        import indlan as ind
    except ImportError:
        raise HTTPException(
            status_code=503,
            detail="IndLan runtime is not installed on the server.",
        )

    stdout = io.StringIO()
    try:
        with contextlib.redirect_stdout(stdout), contextlib.redirect_stderr(stdout):
            ind.run(request.code)
        return IndLanExecuteResponse(stdout=stdout.getvalue(), ok=True)
    except Exception as exc:
        return IndLanExecuteResponse(
            stdout=stdout.getvalue(),
            ok=False,
            error=str(exc),
        )


@router.get("/sessions", response_model=List[ChatSessionSimple])
def get_user_sessions(
    db: Session = Depends(get_db),
    current_user: Optional[User] = Depends(get_optional_current_user)
):
    if not current_user:
        return []
    sessions = db.query(ChatSession).filter(ChatSession.user_id == current_user.id).order_by(ChatSession.updated_at.desc()).all()
    return sessions

@router.post("/sessions", response_model=ChatSessionSimple)
def create_session(
    title: str = "New Conversation",
    model: str = "llama-3.3-70b-versatile",
    db: Session = Depends(get_db),
    current_user: Optional[User] = Depends(get_optional_current_user)
):
    user_id = current_user.id if current_user else 0
    new_session_id = str(uuid.uuid4())
    session = ChatSession(
        id=new_session_id,
        user_id=user_id,
        title=title,
        model_used=model
    )
    db.add(session)
    db.commit()
    db.refresh(session)
    return session

@router.get("/sessions/{session_id}", response_model=ChatSessionOut)
def get_session_details(
    session_id: str,
    db: Session = Depends(get_db),
    current_user: Optional[User] = Depends(get_optional_current_user)
):
    user_id = current_user.id if current_user else 0
    session = db.query(ChatSession).filter(ChatSession.id == session_id).first()
    if not session:
        raise HTTPException(status_code=404, detail="Chat session not found")
    return session

@router.delete("/sessions/{session_id}")
def delete_session(
    session_id: str,
    db: Session = Depends(get_db),
    current_user: Optional[User] = Depends(get_optional_current_user)
):
    session = db.query(ChatSession).filter(ChatSession.id == session_id).first()
    if not session:
        raise HTTPException(status_code=404, detail="Chat session not found")
    db.delete(session)
    db.commit()
    return {"message": "Session deleted successfully"}

@router.post("/stream")
async def stream_chat_response(
    msg: MessageCreate,
    db: Session = Depends(get_db),
    current_user: Optional[User] = Depends(get_optional_current_user)
):
    user_id = current_user.id if current_user else 0
    session_id = msg.session_id

    if not session_id:
        session_id = str(uuid.uuid4())
        title_text = msg.prompt[:30] + "..." if len(msg.prompt) > 30 else msg.prompt
        session = ChatSession(
            id=session_id,
            user_id=user_id,
            title=title_text,
            model_used=msg.model or "llama-3.3-70b-versatile"
        )
        db.add(session)
        db.commit()
    else:
        session = db.query(ChatSession).filter(ChatSession.id == session_id).first()
        if not session:
            session = ChatSession(
                id=session_id,
                user_id=user_id,
                title=msg.prompt[:30],
                model_used=msg.model or "llama-3.3-70b-versatile"
            )
            db.add(session)
            db.commit()

    settings = db.query(UserSettings).filter(UserSettings.user_id == user_id).first() if current_user else None
    language = settings.language if settings else "en"

    # The IndLan prompt is mandatory; user settings may add, but never remove, it.
    custom_prompt = settings.system_prompt if settings and settings.system_prompt else ""
    system_prompt = INDLAN_SYSTEM_PROMPT
    if custom_prompt.strip():
        system_prompt += "\n\nAdditional user preference:\n" + custom_prompt.strip()
    system_prompt += f"\nPreferred response language: {language}. Programming code must remain in IndLan syntax."
    temperature = settings.temperature if settings else 0.7
    top_p = settings.top_p if settings else 0.9

    # Detect if user prompt contains a website URL (e.g. www.bhavyasolanki.online or http/https)
    url_match = re.search(r'https?://[^\s]+|www\.[^\s]+', msg.prompt)
    web_context = ""
    if url_match:
        target_url = url_match.group(0)
        web_res = await web_service.fetch_website_content(target_url)
        if web_res.get("success"):
            web_context = f"\n\n[LIVE WEBSITE CONTEXT FROM {target_url}]\nTitle: {web_res.get('title')}\nContent Summary:\n{web_res.get('content')}\n[END WEBSITE CONTEXT]\n\nPlease use the above live website information to accurately answer the user."

    # Save user message
    user_msg = ChatMessage(
        session_id=session_id,
        role="user",
        content=msg.prompt
    )
    db.add(user_msg)
    db.commit()

    previous_messages = db.query(ChatMessage).filter(ChatMessage.session_id == session_id).order_by(ChatMessage.created_at.asc()).all()
    formatted_messages = [{"role": "system", "content": system_prompt + web_context}]
    for m in previous_messages:
        formatted_messages.append({"role": m.role, "content": m.content})

    async def token_generator():
        accumulated_text = ""
        yield f"[SESSION_ID:{session_id}]\n"
        
        async for chunk in ai_service.stream_chat(
            messages=formatted_messages,
            model=msg.model or "llama-3.3-70b-versatile",
            temperature=temperature,
            top_p=top_p
        ):
            accumulated_text += chunk
            yield chunk

        if accumulated_text:
            assistant_msg = ChatMessage(
                session_id=session_id,
                role="assistant",
                content=accumulated_text
            )
            db.add(assistant_msg)
            session.updated_at = datetime.utcnow()
            db.commit()

    return StreamingResponse(token_generator(), media_type="text/plain")
