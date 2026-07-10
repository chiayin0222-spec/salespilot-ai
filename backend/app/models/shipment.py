from sqlalchemy import Column, Date, DateTime, Integer, Text
from sqlalchemy.sql import func

from app.database.session import Base


class Shipment(Base):
    __tablename__ = "shipments"

    shipment_id = Column(Integer, primary_key=True, index=True)
    shipment_no = Column(Text, nullable=False, unique=True)
    customer_id = Column(Integer, nullable=False)
    shipment_date = Column(Date, nullable=False)
    status = Column(Text, default="preparing")
    total_quantity = Column(Integer, default=0)
    total_amount = Column(Integer, default=0)
    recipient_name = Column(Text)
    shipping_address = Column(Text)
    notes = Column(Text)
    is_deleted = Column(Integer, default=0)
    created_at = Column(DateTime, server_default=func.now())
    updated_at = Column(DateTime, server_default=func.now())


class ShipmentItem(Base):
    __tablename__ = "shipment_items"

    shipment_item_id = Column(Integer, primary_key=True, index=True)
    shipment_id = Column(Integer, nullable=False)
    product_id = Column(Integer, nullable=False)
    quantity = Column(Integer, nullable=False)
    unit_price = Column(Integer, default=0)
    amount = Column(Integer, default=0)
    notes = Column(Text)
    created_at = Column(DateTime, server_default=func.now())
    updated_at = Column(DateTime, server_default=func.now())
