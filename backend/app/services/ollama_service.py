import json
import httpx
from typing import AsyncGenerator, List, Dict
from app.core.config import settings

class OllamaService:
    def __init__(self, base_url: str = settings.OLLAMA_BASE_URL):
        self.base_url = base_url

    async def check_health(self) -> bool:
        """Check if local Ollama service is reachable."""
        try:
            async with httpx.AsyncClient(timeout=3.0) as client:
                res = await client.get(f"{self.base_url}/api/tags")
                return res.status_code == 200
        except Exception:
            return False

    async def list_installed_models(self) -> List[str]:
        """Fetch list of models downloaded in Ollama."""
        try:
            async with httpx.AsyncClient(timeout=5.0) as client:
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
        """Stream response chunks token-by-token from local Ollama API."""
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
            async with httpx.AsyncClient(timeout=120.0) as client:
                async with client.stream("POST", url, json=payload) as response:
                    if response.status_code != 200:
                        yield f"[Error: Ollama service returned HTTP {response.status_code}. Make sure '{model}' is pulled via 'ollama pull {model}']"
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
            yield f"[Ollama Connection Error: Local Ollama is not running on {self.base_url}. Please launch Ollama service using 'ollama serve' in terminal.]"
        except Exception as e:
            yield f"[Error generating response: {str(e)}]"

ollama_service = OllamaService()
