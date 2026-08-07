from fastapi import APIRouter, Query, HTTPException
from app.services.web_service import web_service

router = APIRouter(prefix="/api/web", tags=["Web Search & Fetcher"])

@router.get("/fetch")
async def fetch_website(url: str = Query(..., description="Target website URL to fetch and summarize")):
    """Fetch website text content by URL (e.g., https://www.bhavyasolanki.online)."""
    result = await web_service.fetch_website_content(url)
    if not result.get("success"):
        raise HTTPException(status_code=400, detail=result.get("error", "Failed to fetch website"))
    return result

@router.get("/search")
async def search_web(q: str = Query(..., description="Web search query")):
    """Perform web search query."""
    return await web_service.search_web(q)
