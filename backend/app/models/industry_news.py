from sqlalchemy import Column, Date, DateTime, Integer, Text
from sqlalchemy.sql import func

from app.database.session import Base


class IndustryNews(Base):
    __tablename__ = "industry_news"

    news_id = Column(Integer, primary_key=True, index=True)
    title = Column(Text, nullable=False)
    category = Column(Text)
    source = Column(Text)
    summary = Column(Text)
    publish_date = Column(Date)
    impact_score = Column(Integer, default=0)
    sentiment = Column(Text)
    affected_products = Column(Text)
    url = Column(Text)
    created_at = Column(DateTime, server_default=func.now())
    updated_at = Column(DateTime, server_default=func.now())
