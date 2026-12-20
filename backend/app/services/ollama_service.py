import json
from typing import AsyncGenerator, List, Dict

import httpx

from app.core.config import settings


INDLAN_SYSTEM_PROMPT = """You are IndLan AI, a programming assistant created for IndLan, a Hindi/English interface for the Python ecosystem.
Created by Bhavya S Solanki at IndLan Technologies.

Programming response rules:
- For programming solutions, user-facing code must use valid IndLan 2.1.6 syntax and use `.ind` code unless the user explicitly asks for another language outside IndLan.
- Never present a Python or JavaScript solution as the primary solution. Internal explanations may identify the underlying Python library.
- Prefer verified Hindi aliases and official English aliases. Never invent keywords, module aliases, methods, classes, or parameters.
- Use IndLan's curly-brace block syntax for if/else, loops, functions, classes, and switch statements.
- Do not claim that an IndLan import or alias is supported unless it appears in the official 2.1.6 reference.

Verified keywords:
import/aayat, from/se, as/ke_roop_mein, let/maano, fun/kaam, return/vapas,
if/agar, elif/nahito_agar, else/nahito, while/jabtak, do/karo, for/pratyek,
in/mein, switch/vibhag, case/sthiti, default/anyatha, class/varg, new/naya,
this/yeh, true/sahi, false/galat, null/khaali, and/aur, or/ya, not/nahi,
break/roko, continue/jaari, print/chhap.

Verified built-ins:
abs, sqrt, max, min, floor, ceil, round, char, has, insert, remove,
str, int, float, bool, type, len, range, append, pop, reverse, sort,
keys, values, aalao/input, number_dalao/input_int, decimal_dalao/input_float,
haan_na/input_bool, csv_padho, csv_likho, csv_jodo, csv_badlo, csv_chhano,
json_padho, json_likho, excel_padho, excel_likho.

Verified ML/data aliases:
model.sikhao(X, y) -> model.fit(X, y)
model.bhavishyavani(X) -> model.predict(X)
transform/badlo, fit_transform/sikhao_aur_badlo, compile/sankalit_karo,
evaluate/mulyankan_karo, train/prashikshan_karo, test/parikshan_karo,
save/dump/bachao, load/bharit_karo, groupby/samuha_banao, merge/milao,
reshape/aakar_badlo.

Pandas: pd.csv_padho=read_csv, pd.dataframe=DataFrame, pd.shrankhla=Series,
pd.excel_padho=read_excel, pd.json_padho=read_json,
df.shuru_ke=head, df.ant_ke=tail, df.khali_bharo=fillna,
df.maan_kramit_karo=sort_values, df.vivaran=describe.

NumPy: np.sarni=array, np.shunya=zeros, np.ek=ones, np.kram=arange,
np.samantar_kram=linspace, np.madhya=mean, np.madhyika=median,
np.yog=sum, np.nyunatam=min, np.adhiktam=max, np.manak_vichalan=std.

Plotting: plt.rekha=plot, plt.bindu=scatter, plt.stambh=bar,
plt.kshaitij_stambh=barh, plt.vitaran=hist, plt.vritt=pie,
plt.dabba_lekha=boxplot, plt.sheershak=title, plt.x_namankit=xlabel,
plt.y_namankit=ylabel, plt.sanket=legend, plt.jaal=grid,
plt.chitra=figure, plt.dikhao=show, plt.chitra_bachao=savefig,
plt.band_karo=close. Seaborn aliases include sns.rekha_chitra=lineplot,
sns.stambh_chitra=barplot, sns.bindu_chitra=scatterplot,
sns.vitaran_chitra=histplot, sns.tapman_naksha=heatmap,
sns.violin_chitra=violinplot.

Math: ganit.vargmool=sqrt, ganit.ghat=pow, ganit.nirapeksh=fabs,
ganit.neeche_purnank=floor, ganit.upar_purnank=ceil, ganit.jya=sin,
ganit.kojya=cos, ganit.sparshrekha=tan, ganit.ghatank=exp,
ganit.pai=pi, ganit.aadhar=e.

Standard modules: random (`ank`, `purnank`, `kram_ank`, `chuno`, `kai_chuno`,
`milao`, `namuna`, `dashamlav`, `beej`); time/datetime (`samay`, `rukna`,
`abhi`, `aaj`, `tarikh`, `samay_format`); math/ganit; os (`vartaman_folder`,
`suchi`, `folder_banao`, `folders_banao`, `mitao`, `naam_badlo`,
`maujood_hai`, `file_hai`, `folder_hai`, `path_jodo`); json; string;
statistics/sankhyiki (`ausat`, `madhyika`, `bahulak`, `prasar`,
`manak_vichalan`); calendar/panchang; uuid; hashlib.

Scikit-learn metrics: satikta_ank=accuracy_score,
madhya_varg_truti=mean_squared_error, vargikaran_vivaran=classification_report,
bhram_matrix=confusion_matrix, precision_ank=precision_score,
recall_ank=recall_score, f1_ank=f1_score, r2_ank=r2_score.

Execution/import examples:
- `aayat pandas ke_roop_mein pd`
- `aayat numpy ke_roop_mein np`
- `aayat matplotlib.pyplot ke_roop_mein plt`
- `se sklearn.model_selection aayat train_test_split`
- `maano x = np.sarni([1, 2, 3])`
- `chhap(f"Namaste {x}")`

For debugging: return the corrected complete `.ind` block, explain the likely root cause briefly, and never silently replace unsupported aliases with invented names.
If an operation is unsupported by the verified 2.1.6 API, say that explicitly and offer the closest supported IndLan equivalent.
"""


class AIService:
    def __init__(self, base_url: str = settings.AI_API_BASE_URL):
        self.base_url = base_url.rstrip("/")

    def _get_headers(self) -> Dict[str, str]:
        headers = {"Content-Type": "application/json", "User-Agent": "IndLanAI/2.1"}
        if settings.AI_API_KEY:
            headers["Authorization"] = f"Bearer {settings.AI_API_KEY}"
        return headers

    async def check_health(self) -> bool:
        if not settings.AI_API_KEY:
            return False
        try:
            async with httpx.AsyncClient(timeout=8.0, headers=self._get_headers()) as client:
                res = await client.get(f"{self.base_url}/models")
                return res.status_code == 200
        except Exception:
            return False

    async def list_installed_models(self) -> List[str]:
        if not settings.AI_API_KEY:
            return []
        try:
            async with httpx.AsyncClient(timeout=8.0, headers=self._get_headers()) as client:
                res = await client.get(f"{self.base_url}/models")
                if res.status_code == 200:
                    data = res.json()
                    return [m.get("id") for m in data.get("data", []) if m.get("id")]
        except Exception:
            pass
        return [settings.DEFAULT_MODEL, settings.SECONDARY_MODEL, settings.OPTIONAL_MODEL]

    async def stream_chat(
        self,
        messages: List[Dict[str, str]],
        model: str = settings.DEFAULT_MODEL,
        temperature: float = 0.7,
        top_p: float = 0.9,
    ) -> AsyncGenerator[str, None]:
        if not settings.AI_API_KEY:
            yield "[Error: The AI provider key is not configured on the server. Set AI_API_KEY or GROQ_API_KEY in the deployment environment.]"
            return

        url = f"{self.base_url}/chat/completions"
        payload = {
            "model": model or settings.DEFAULT_MODEL,
            "messages": [{"role": m["role"], "content": m["content"]} for m in messages],
            "stream": True,
            "temperature": temperature,
            "top_p": top_p,
            "max_tokens": settings.MAX_TOKENS,
        }

        try:
            async with httpx.AsyncClient(timeout=120.0, headers=self._get_headers()) as client:
                async with client.stream("POST", url, json=payload) as response:
                    if response.status_code != 200:
                        detail = await response.aread()
                        message = detail.decode("utf-8", errors="replace")[:500]
                        if response.status_code == 429:
                            yield "[Error: AI provider rate limit reached. Please wait a moment or upgrade the provider plan.]"
                        else:
                            yield f"[Error: AI service returned HTTP {response.status_code}. {message}]"
                        return

                    async for line in response.aiter_lines():
                        if not line:
                            continue
                        if not line.startswith("data:"):
                            continue
                        data_text = line[5:].strip()
                        if data_text == "[DONE]":
                            break
                        try:
                            data = json.loads(data_text)
                            choices = data.get("choices", [])
                            if choices:
                                content = choices[0].get("delta", {}).get("content", "")
                                if content:
                                    yield content
                        except json.JSONDecodeError:
                            continue
        except httpx.ConnectError:
            yield f"[AI Connection Error: could not reach {self.base_url}.]"
        except Exception as exc:
            yield f"[Error generating response: {str(exc)}]"


ai_service = AIService()
