import json
import httpx
from typing import AsyncGenerator, List, Dict
from app.core.config import settings

class AIService:
    def __init__(self, base_url: str = settings.AI_API_BASE_URL):
        self.base_url = base_url

    def _get_headers(self) -> Dict[str, str]:
        headers = {
            "User-Agent": "IndLanAI/1.0"
        }
        if settings.AI_API_KEY:
            headers["Authorization"] = f"Bearer {settings.AI_API_KEY}"
        return headers

    async def check_health(self) -> bool:
        """Check if AI service is reachable."""
        try:
            async with httpx.AsyncClient(timeout=5.0, headers=self._get_headers()) as client:
                res = await client.get(f"{self.base_url}/api/tags")
                return res.status_code == 200
        except Exception:
            return False

    async def list_installed_models(self) -> List[str]:
        """Fetch list of models available in AI service."""
        try:
            async with httpx.AsyncClient(timeout=5.0, headers=self._get_headers()) as client:
                res = await client.get(f"{self.base_url}/api/tags")
                if res.status_code == 200:
                    data = res.json()
                    return [m.get("name") for m in data.get("models", [])]
        except Exception:
            pass
        return [settings.DEFAULT_MODEL, settings.SECONDARY_MODEL, settings.OPTIONAL_MODEL]

    async def stream_chat(
        self,
        messages: List[Dict[str, str]],
        model: str = settings.DEFAULT_MODEL,
        temperature: float = 0.7,
        top_p: float = 0.9
    ) -> AsyncGenerator[str, None]:
        """Stream response chunks token-by-token from AI API."""
        url = f"{self.base_url}/api/chat"
        payload = {
            "model": model,
            "messages": messages,
            "stream": True,
            "options": {
                "temperature": temperature,
                "top_p": top_p
            }
        }

        try:
            async with httpx.AsyncClient(timeout=120.0, headers=self._get_headers()) as client:
                async with client.stream("POST", url, json=payload) as response:
                    if response.status_code != 200:
                        yield f"[Error: AI service returned HTTP {response.status_code}. Make sure '{model}' is available.]"
                        return

                    async for line in response.aiter_lines():
                        if not line:
                            continue
                        try:
                            data = json.loads(line)
                            content = data.get("message", {}).get("content", "")
                            if content:
                                yield content
                            if data.get("done", False):
                                break
                        except json.JSONDecodeError:
                            continue
        except httpx.ConnectError:
            yield f"[AI Connection Error: AI service is not running on {self.base_url}. Please start the AI service.]"
        except Exception as e:
            yield f"[Error generating response: {str(e)}]"

ai_service = AIService()
