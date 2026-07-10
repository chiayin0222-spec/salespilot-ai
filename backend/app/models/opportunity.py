from sqlalchemy import Column, Date, DateTime, Integer, Text
from sqlalchemy.sql import func

from app.database.session import Base


class Opportunity(Base):
    __tablename__ = "opportunities"

    opportunity_id = Column(Integer, primary_key=True, index=True)
    customer_id = Column(Integer, nullable=False)
    owner_user_id = Column(Integer)
    opportunity_name = Column(Text, nullable=False)
    product_id = Column(Integer)
    expected_amount = Column(Integer, default=0)
    expected_close_date = Column(Date)
    probability = Column(Integer, default=0)
    stage = Column(Text, default="new")
    ai_probability = Column(Integer)
    is_deleted = Column(Integer, default=0)
    created_at = Column(DateTime, server_default=func.now())
    updated_at = Column(DateTime, server_default=func.now())
