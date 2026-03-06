from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select

from models.database import get_db
from models.content_model import ContentAsset

router = APIRouter(prefix="/history", tags=["History"])

@router.get("/")
async def get_history(db: AsyncSession = Depends(get_db)):
    stmt = select(ContentAsset).order_by(ContentAsset.created_at.desc())
    result = await db.execute(stmt)
    assets = result.scalars().all()
    return assets
