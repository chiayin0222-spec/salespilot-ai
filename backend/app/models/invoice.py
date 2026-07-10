from sqlalchemy import Column, Date, DateTime, Integer, Text
from sqlalchemy.sql import func

from app.database.session import Base


class Invoice(Base):
    __tablename__ = "invoices"

    invoice_id = Column(Integer, primary_key=True, index=True)
    invoice_no = Column(Text, nullable=False, unique=True)
    customer_id = Column(Integer, nullable=False)
    shipment_id = Column(Integer)
    invoice_date = Column(Date, nullable=False)
    due_date = Column(Date)
    amount = Column(Integer, default=0)
    paid_amount = Column(Integer, default=0)
    payment_status = Column(Text, default="unpaid")
    notes = Column(Text)
    is_deleted = Column(Integer, default=0)
    created_at = Column(DateTime, server_default=func.now())
    updated_at = Column(DateTime, server_default=func.now())
