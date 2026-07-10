from datetime import date
from typing import Optional

from pydantic import BaseModel


class PaymentBase(BaseModel):
    invoice_id: Optional[int] = None
    customer_id: int
    payment_date: date
    payment_amount: int
    payment_method: Optional[str] = None
    remark: Optional[str] = None


class PaymentCreate(PaymentBase):
    pass


class PaymentUpdate(BaseModel):
    invoice_id: Optional[int] = None
    customer_id: Optional[int] = None
    payment_date: Optional[date] = None
    payment_amount: Optional[int] = None
    payment_method: Optional[str] = None
    remark: Optional[str] = None


class PaymentResponse(PaymentBase):
    payment_id: int

    class Config:
        from_attributes = True
