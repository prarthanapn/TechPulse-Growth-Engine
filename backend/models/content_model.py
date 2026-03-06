import datetime
from sqlalchemy import Column, Integer, String, Text, DateTime
from sqlalchemy.orm import declarative_base

Base = declarative_base()

class SignalItem(Base):
    __tablename__ = "signals"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String)
    content = Column(Text)
    source = Column(String)
    url = Column(String)
    category = Column(String)
    trend_score = Column(Integer, default=50)
    mode_suggestion = Column(String, default="Fast")
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

class ContentAsset(Base):
    __tablename__ = "content_assets"

    id = Column(Integer, primary_key=True, index=True)
    signal_id = Column(Integer, index=True)
    signal_title = Column(String)
    signal_category = Column(String)
    mode = Column(String)
    strategy_brief = Column(Text)
    linkedin_post = Column(Text)
    x_thread = Column(Text)
    article_intro = Column(Text)
    critique_trace = Column(Text)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)
