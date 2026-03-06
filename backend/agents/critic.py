from langchain_openai import ChatOpenAI
from langchain.prompts import PromptTemplate
from config import settings

class Critic:
    def __init__(self):
        self.llm = ChatOpenAI(temperature=0, api_key=settings.CEREBASE_API_KEY, base_url=settings.CEREBASE_BASE_URL)
        self.prompt = PromptTemplate(
            input_variables=["content"],
            template="Review the following generated content and provide a critique trace to improve it. Suggest 1 sentence of improvements.\n\nContent: {content}\nCritique Trace:"
        )
        self.chain = self.prompt | self.llm

    async def critique(self, content: dict) -> str:
        combined_content = f"LinkedIn: {content.get('linkedin_post')}\nX Thread: {content.get('x_thread')}\nArticle: {content.get('article_intro')}"
        try:
            res = await self.chain.ainvoke({"content": combined_content})
            return res.content.strip()
        except Exception as e:
            return f"Critique error: {str(e)}"

critic = Critic()
