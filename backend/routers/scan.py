from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from models.database import get_db
from services.signal_service import signal_service

from sqlalchemy.future import select
from models.content_model import SignalItem

router = APIRouter(tags=["Scan"])

@router.post("/scan-signals")
async def scan_signals(db: AsyncSession = Depends(get_db)):
    await signal_service.process_and_store_signals(db)
    stmt = select(SignalItem).order_by(SignalItem.created_at.desc()).limit(15)
    result = await db.execute(stmt)
    return {"signals": result.scalars().all()}

@router.get("/signals")
async def get_signals(db: AsyncSession = Depends(get_db)):
    stmt = select(SignalItem).order_by(SignalItem.created_at.desc()).limit(50)
    result = await db.execute(stmt)
    return {"signals": result.scalars().all()}
