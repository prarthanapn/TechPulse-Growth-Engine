from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    CEREBASE_API_KEY: str
    CEREBASE_BASE_URL: str = "https://api.cerebras.ai/v1"
    DATABASE_URL: str
    CHROMA_PERSIST_DIR: str = "./chroma_db"

    class Config:
        env_file = ".env"

settings = Settings()
