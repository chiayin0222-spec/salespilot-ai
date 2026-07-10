from datetime import date
from typing import Optional

from pydantic import BaseModel


class InvoiceBase(BaseModel):
    invoice_no: str
    customer_id: int
    shipment_id: Optional[int] = None
    invoice_date: date
    due_date: Optional[date] = None
    amount: Optional[int] = 0
    paid_amount: Optional[int] = 0
    payment_status: Optional[str] = "unpaid"
    notes: Optional[str] = None


class InvoiceCreate(InvoiceBase):
    pass


class InvoiceUpdate(BaseModel):
    invoice_no: Optional[str] = None
    customer_id: Optional[int] = None
    shipment_id: Optional[int] = None
    invoice_date: Optional[date] = None
    due_date: Optional[date] = None
    amount: Optional[int] = None
    paid_amount: Optional[int] = None
    payment_status: Optional[str] = None
    notes: Optional[str] = None


class InvoiceResponse(InvoiceBase):
    invoice_id: int
    is_deleted: int

    class Config:
        from_attributes = True
