from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager

from models.database import engine
from models.content_model import Base
from routers import scan, generate, history
from services.scheduler_service import start_scheduler

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Initialize DB
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
        
    # Start Scheduler
    start_scheduler()
    
    yield

app = FastAPI(title="TechPulse Growth Engine", lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(scan.router)
app.include_router(generate.router)
app.include_router(history.router)

@app.get("/")
async def root():
    return {"message": "TechPulse API is running"}
