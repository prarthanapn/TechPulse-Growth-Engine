from langchain_openai import ChatOpenAI
from langchain.prompts import PromptTemplate
from config import settings

class Classifier:
    def __init__(self):
        self.llm = ChatOpenAI(temperature=0, api_key=settings.CEREBASE_API_KEY, base_url=settings.CEREBASE_BASE_URL)
        self.prompt = PromptTemplate(
            input_variables=["text"],
            template="Classify the following text into a category such as AI, Web Development, Startups, or General Tech. Be concise.\n\nText: {text}\nCategory:"
        )
        self.chain = self.prompt | self.llm

    async def classify(self, text: str) -> str:
        try:
            res = await self.chain.ainvoke({"text": text})
            return res.content.strip()
        except Exception as e:
            return f"Uncategorized: {str(e)}"

classifier = Classifier()
