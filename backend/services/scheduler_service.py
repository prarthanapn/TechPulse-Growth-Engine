import asyncio
from apscheduler.schedulers.asyncio import AsyncIOScheduler
from models.database import async_session
from services.signal_service import signal_service

scheduler = AsyncIOScheduler()

async def scheduled_scan():
    print("Running scheduled scan...")
    async with async_session() as db:
        await signal_service.process_and_store_signals(db)

def start_scheduler():
    scheduler.add_job(scheduled_scan, 'interval', minutes=60)
    scheduler.start()
