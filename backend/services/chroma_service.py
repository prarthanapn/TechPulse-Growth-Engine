from typing import List, Dict, Any
from chromadb import PersistentClient
from config import settings

class ChromaService:
    def __init__(self):
        self.client = PersistentClient(path=settings.CHROMA_PERSIST_DIR)
        self.collection = self.client.get_or_create_collection(name="signals")

    def add_signal(self, signal_id: int, text: str, metadata: Dict[str, Any]):
        self.collection.add(
            documents=[text],
            metadatas=[metadata],
            ids=[str(signal_id)]
        )

    def search_similar(self, text: str, n_results: int = 3):
        results = self.collection.query(
            query_texts=[text],
            n_results=n_results
        )
        return results

chroma_service = ChromaService()
