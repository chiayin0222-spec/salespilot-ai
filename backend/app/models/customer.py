from sqlalchemy import Column, Float, Integer, Text, DateTime
from sqlalchemy.sql import func

from app.database.session import Base


class Customer(Base):
    __tablename__ = "customers"

    customer_id = Column(Integer, primary_key=True, index=True)
    company_name = Column(Text, nullable=False)
    tax_id = Column(Text, unique=True)
    contact_person = Column(Text)
    address = Column(Text)
    business_hours = Column(Text)
    revisit_cycle = Column(Integer)
    industry_type = Column(Text)
    customer_products = Column(Text)
    customer_tags = Column(Text)
    holiday_info = Column(Text)
    capital_amount = Column(Integer)
    market_type = Column(Text)
    customer_level = Column(Text, default="C")
    customer_status = Column(Text, default="潛在")
    owner_user_id = Column(Integer, nullable=True)
    latitude = Column(Float)
    longitude = Column(Float)
    notes = Column(Text)
    is_deleted = Column(Integer, default=0)
    created_at = Column(DateTime, server_default=func.now())
    updated_at = Column(DateTime, server_default=func.now())
