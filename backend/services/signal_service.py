from sqlalchemy.ext.asyncio import AsyncSession
from models.content_model import SignalItem
from services.chroma_service import chroma_service
from agents.classifier import classifier
from agents.signal_scanner import signal_scanner

class SignalService:
    async def process_and_store_signals(self, db: AsyncSession):
        signals = await signal_scanner.scan_all()
        count = 0
        for sig in signals:
            try:
                # Classify
                category = await classifier.classify(sig["content"])
                sig["category"] = category
                
                # Save to PG
                new_signal = SignalItem(
                    title=sig["title"],
                    content=sig["content"],
                    url=sig["url"],
                    source=sig["source"],
                    category=category
                )
                db.add(new_signal)
                await db.commit()
                await db.refresh(new_signal)
                
                # Save to Chroma
                chroma_service.add_signal(
                    signal_id=new_signal.id,
                    text=sig["content"],
                    metadata={
                        "title": sig.get("title", ""),
                        "category": category,
                        "source": sig.get("source", "")
                    }
                )
                count += 1
            except Exception as e:
                print(f"Error processing signal: {e}")
                
        return count

signal_service = SignalService()
