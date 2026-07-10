from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.session import get_db
from app.models.industry_news import IndustryNews
from app.schemas.industry_news import (
    IndustryNewsCreate,
    IndustryNewsResponse,
    IndustryNewsUpdate,
)

router = APIRouter(prefix="/industry-news", tags=["Industry News"])


@router.get("/", response_model=list[IndustryNewsResponse])
def get_industry_news(db: Session = Depends(get_db)):
    return (
        db.query(IndustryNews)
        .order_by(IndustryNews.publish_date.desc(), IndustryNews.news_id.desc())
        .limit(20)
        .all()
    )


@router.post("/", response_model=IndustryNewsResponse)
def create_industry_news(news: IndustryNewsCreate, db: Session = Depends(get_db)):
    new_news = IndustryNews(**news.model_dump())
    db.add(new_news)
    db.commit()
    db.refresh(new_news)
    return new_news


@router.get("/{news_id}", response_model=IndustryNewsResponse)
def get_industry_news_item(news_id: int, db: Session = Depends(get_db)):
    news = db.query(IndustryNews).filter(IndustryNews.news_id == news_id).first()
    if not news:
        raise HTTPException(status_code=404, detail="Industry news not found")
    return news


@router.put("/{news_id}", response_model=IndustryNewsResponse)
def update_industry_news(
    news_id: int,
    news_update: IndustryNewsUpdate,
    db: Session = Depends(get_db),
):
    news = db.query(IndustryNews).filter(IndustryNews.news_id == news_id).first()
    if not news:
        raise HTTPException(status_code=404, detail="Industry news not found")

    for key, value in news_update.model_dump(exclude_unset=True).items():
        setattr(news, key, value)

    db.commit()
    db.refresh(news)
    return news


@router.delete("/{news_id}")
def delete_industry_news(news_id: int, db: Session = Depends(get_db)):
    news = db.query(IndustryNews).filter(IndustryNews.news_id == news_id).first()
    if not news:
        raise HTTPException(status_code=404, detail="Industry news not found")

    db.delete(news)
    db.commit()
    return {"message": "Industry news deleted successfully"}
