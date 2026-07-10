from sqlalchemy import Column, DateTime, Integer, Text
from sqlalchemy.sql import func

from app.database.session import Base


class Activity(Base):
    __tablename__ = "activities"

    activity_id = Column(Integer, primary_key=True, index=True)
    customer_id = Column(Integer, nullable=False)
    user_id = Column(Integer)
    activity_type = Column(Text, default="visit")
    visit_date = Column(DateTime)
    phone_call = Column(Text)
    email = Column(Text)
    notes = Column(Text)
    next_visit = Column(DateTime)
    follow_up_status = Column(Text, default="open")
    is_deleted = Column(Integer, default=0)
    created_at = Column(DateTime, server_default=func.now())
    updated_at = Column(DateTime, server_default=func.now())
