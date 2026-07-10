from sqlalchemy import Column, Integer, Text, DateTime
from sqlalchemy.sql import func

from app.database.session import Base


class Product(Base):
    __tablename__ = "products"

    product_id = Column(Integer, primary_key=True, index=True)
    product_name = Column(Text, nullable=False)
    category = Column(Text)
    model_number = Column(Text)
    description = Column(Text)
    unit = Column(Text)
    standard_price = Column(Integer)
    cost = Column(Integer)
    standard_cycle_days = Column(Integer)
    stock_quantity = Column(Integer, default=0)
    in_transit_quantity = Column(Integer, default=0)
    accepted_order_quantity = Column(Integer, default=0)
    next_restock_date = Column(Text)
    safety_stock_quantity = Column(Integer, default=0)
    is_active = Column(Integer, default=1)
    notes = Column(Text)
    is_deleted = Column(Integer, default=0)
    created_at = Column(DateTime, server_default=func.now())
    updated_at = Column(DateTime, server_default=func.now())
    
