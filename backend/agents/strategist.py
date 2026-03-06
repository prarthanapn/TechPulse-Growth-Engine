from langchain_openai import ChatOpenAI
from langchain.prompts import PromptTemplate
from config import settings

class Strategist:
    def __init__(self):
        self.llm = ChatOpenAI(temperature=0.7, api_key=settings.CEREBASE_API_KEY, base_url=settings.CEREBASE_BASE_URL)
        self.prompt = PromptTemplate(
            input_variables=["signal", "mode"],
            template="You are a content strategist. Given the following signal and mode ({mode}), create a strategy brief outlining what content to create.\n\nSignal: {signal}\n\nStrategy Brief:"
        )
        self.chain = self.prompt | self.llm

    async def strategize(self, signal: str, mode: str) -> str:
        try:
            res = await self.chain.ainvoke({"signal": signal, "mode": mode})
            return res.content.strip()
        except Exception as e:
            return f"Failed strategy formulation: {str(e)}"

strategist = Strategist()
