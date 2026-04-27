from pydantic_settings import BaseSettings
from typing import Optional

class Settings(BaseSettings):
    
    # MongoDB
    llm_model: str = "llama-3.1-8b-instant"
    mongo_uri: str = "mongodb://localhost:27017/rootcrush"
    
    # LLM Provider
    llm_provider: str = "groq"
    
    # Groq
    groq_api_key: Optional[str] = None
    groq_model: str = "llama-3.1-8b-instant"
    
    # ChromaDB
    chroma_path: str = "./chroma_db"
    
    # Server
    port: int = 8000

    class Config:
        env_file = ".env"
        case_sensitive = False

# Single instance used everywhere
settings = Settings()