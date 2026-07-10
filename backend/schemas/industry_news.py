from datetime import date
from typing import Optional

from pydantic import BaseModel


class IndustryNewsBase(BaseModel):
    title: str
    category: Optional[str] = None
    source: Optional[str] = None
    summary: Optional[str] = None
    publish_date: Optional[date] = None
    impact_score: Optional[int] = 0
    sentiment: Optional[str] = None
    affected_products: Optional[str] = None
    url: Optional[str] = None


class IndustryNewsCreate(IndustryNewsBase):
    pass


class IndustryNewsUpdate(BaseModel):
    title: Optional[str] = None
    category: Optional[str] = None
    source: Optional[str] = None
    summary: Optional[str] = None
    publish_date: Optional[date] = None
    impact_score: Optional[int] = None
    sentiment: Optional[str] = None
    affected_products: Optional[str] = None
    url: Optional[str] = None


class IndustryNewsResponse(IndustryNewsBase):
    news_id: int

    class Config:
        from_attributes = True
