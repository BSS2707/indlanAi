import re
import httpx
from typing import Dict, Any, Optional

class WebService:
    def __init__(self):
        self.headers = {
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36 IndLanAI/1.0"
        }

    def clean_html(self, html_content: str) -> str:
        """Strip HTML tags, scripts, and extra whitespace to extract clean readable text."""
        # Remove script and style tags
        cleaned = re.sub(r'<(script|style).*?>.*?</\1>', '', html_content, flags=re.DOTALL | re.IGNORECASE)
        # Remove HTML tags
        cleaned = re.sub(r'<[^>]+>', ' ', cleaned)
        # Collapse multiple spaces and newlines
        cleaned = re.sub(r'\s+', ' ', cleaned).strip()
        return cleaned[:4000]  # Cap length for 3B LLM context efficiency

    async def fetch_website_content(self, url: str) -> Dict[str, Any]:
        """Fetch and parse live website content by URL."""
        if not url.startswith(("http://", "https://")):
            url = f"https://{url}"

        try:
            async with httpx.AsyncClient(timeout=10.0, follow_redirects=True, headers=self.headers) as client:
                res = await client.get(url)
                if res.status_code == 200:
                    text_content = self.clean_html(res.text)
                    
                    # Extract page title
                    title_match = re.search(r'<title>(.*?)</title>', res.text, re.IGNORECASE)
                    title = title_match.group(1).strip() if title_match else url
                    
                    return {
                        "success": True,
                        "url": url,
                        "title": title,
                        "content": text_content,
                        "status_code": 200
                    }
                else:
                    return {
                        "success": False,
                        "url": url,
                        "error": f"Website returned HTTP status {res.status_code}"
                    }
        except Exception as e:
            return {
                "success": False,
                "url": url,
                "error": f"Failed to reach website: {str(e)}"
            }

    async def search_web(self, query: str) -> Dict[str, Any]:
        """Perform a web search using DuckDuckGo JSON API."""
        try:
            url = f"https://html.duckduckgo.com/html/?q={httpx.encode_url(query)}"
            async with httpx.AsyncClient(timeout=8.0, follow_redirects=True, headers=self.headers) as client:
                res = await client.get(url)
                if res.status_code == 200:
                    text = self.clean_html(res.text)
                    return {
                        "query": query,
                        "results": text[:3000]
                    }
        except Exception:
            pass
        return {"query": query, "results": "Search results currently unavailable."}

web_service = WebService()
