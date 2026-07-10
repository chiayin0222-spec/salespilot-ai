from sqlalchemy import Column, Date, DateTime, Integer, Text
from sqlalchemy.sql import func

from app.database.session import Base


class Payment(Base):
    __tablename__ = "payments"

    payment_id = Column(Integer, primary_key=True, index=True)
    invoice_id = Column(Integer)
    customer_id = Column(Integer, nullable=False)
    payment_date = Column(Date, nullable=False)
    payment_amount = Column(Integer, nullable=False)
    payment_method = Column(Text)
    remark = Column(Text)
    created_at = Column(DateTime, server_default=func.now())
    updated_at = Column(DateTime, server_default=func.now())
