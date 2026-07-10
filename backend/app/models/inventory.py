from sqlalchemy import Column, Integer, Text, DateTime, ForeignKey
from sqlalchemy.sql import func

from app.database.session import Base


class Inventory(Base):
    __tablename__ = "inventory"

    inventory_id = Column(Integer, primary_key=True, index=True)

    product_id = Column(Integer, nullable=False)

    warehouse = Column(Text, default="Main Warehouse")

    current_stock = Column(Integer, default=0)

    safety_stock = Column(Integer, default=0)

    in_transit = Column(Integer, default=0)

    reserved_stock = Column(Integer, default=0)

    available_stock = Column(Integer, default=0)

    last_inventory_date = Column(DateTime)

    notes = Column(Text)

    is_deleted = Column(Integer, default=0)

    created_at = Column(DateTime, server_default=func.now())

    updated_at = Column(DateTime, server_default=func.now())