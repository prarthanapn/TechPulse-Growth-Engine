import asyncio
from langchain_openai import ChatOpenAI
from langchain.prompts import PromptTemplate
from config import settings

class Generator:
    def __init__(self):
        self.llm = ChatOpenAI(temperature=0.7, api_key=settings.CEREBASE_API_KEY, base_url=settings.CEREBASE_BASE_URL)
        
        self.linkedin_prompt = PromptTemplate(input_variables=["strategy", "context"], template="Create a Linkedin post based on the strategy.\n\nStrategy: {strategy}\nContext: {context}")
        self.x_thread_prompt = PromptTemplate(input_variables=["strategy", "context"], template="Create an X thread based on the strategy.\n\nStrategy: {strategy}\nContext: {context}")
        self.article_prompt = PromptTemplate(input_variables=["strategy", "context"], template="Create an article intro based on the strategy.\n\nStrategy: {strategy}\nContext: {context}")

        self.linkedin_chain = self.linkedin_prompt | self.llm
        self.x_thread_chain = self.x_thread_prompt | self.llm
        self.article_chain = self.article_prompt | self.llm

    async def generate_content(self, strategy: str, context: str):
        try:
            task1 = self.linkedin_chain.ainvoke({"strategy": strategy, "context": context})
            task2 = self.x_thread_chain.ainvoke({"strategy": strategy, "context": context})
            task3 = self.article_chain.ainvoke({"strategy": strategy, "context": context})
            
            r1, r2, r3 = await asyncio.gather(task1, task2, task3)
            return {
                "linkedin_post": r1.content.strip(),
                "x_thread": r2.content.strip(),
                "article_intro": r3.content.strip()
            }
        except Exception as e:
            return {
                "linkedin_post": "",
                "x_thread": "",
                "article_intro": f"Error: {e}"
            }

generator = Generator()
