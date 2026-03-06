from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from pydantic import BaseModel
from typing import Literal

from models.database import get_db
from models.content_model import SignalItem, ContentAsset
from services.chroma_service import chroma_service
from agents.strategist import strategist
from agents.generator import generator
from agents.critic import critic

router = APIRouter(prefix="/generate-content", tags=["Generate"])

class GenerateRequest(BaseModel):
    signal_id: int
    mode: Literal["fast", "deep"]

@router.post("/")
async def generate_content(req: GenerateRequest, db: AsyncSession = Depends(get_db)):
    # Retrieve signal from DB
    stmt = select(SignalItem).where(SignalItem.id == req.signal_id)
    result = await db.execute(stmt)
    signal = result.scalar_one_or_none()
    
    if not signal:
        raise HTTPException(status_code=404, detail="Signal not found")
        
    # Retrieve similar signals from ChromaDB
    similar_signals_results = chroma_service.search_similar(text=signal.content, n_results=3)
    similar_content = []
    if similar_signals_results and 'documents' in similar_signals_results and similar_signals_results['documents']:
        similar_content = similar_signals_results['documents'][0]
    
    context = f"Signal Content: {signal.content}\n\nSimilar Signals Context:\n{similar_content}"

    # Pipeline
    # 1/2. angle_strategy_chain
    strategy_brief = await strategist.strategize(signal.content, req.mode)
    
    # 3. content_generation_chain
    generated = await generator.generate_content(strategy_brief, context)
    
    # 4. critique_chain
    critique_trace = await critic.critique(generated)
    
    # Store final result in ChromaDB
    chroma_service.add_signal(
        signal_id=signal.id,
        text=f"{strategy_brief} {generated['linkedin_post']}",
        metadata={"type": "generated_content", "signal_id": signal.id}
    )
    
    # Store metadata in DB
    asset = ContentAsset(
        signal_id=signal.id,
        signal_title=signal.title,
        signal_category=signal.category,
        mode=req.mode,
        strategy_brief=strategy_brief,
        linkedin_post=generated["linkedin_post"],
        x_thread=generated["x_thread"],
        article_intro=generated["article_intro"],
        critique_trace=critique_trace
    )
    db.add(asset)
    await db.commit()
    await db.refresh(asset)
    
    return {
        "strategy_brief": strategy_brief,
        "linkedin_post": generated["linkedin_post"],
        "x_thread": generated["x_thread"],
        "article_intro": generated["article_intro"],
        "critique_trace": critique_trace
    }
