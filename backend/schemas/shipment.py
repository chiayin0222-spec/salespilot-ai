from datetime import date
from typing import Optional

from pydantic import BaseModel


class ShipmentBase(BaseModel):
    shipment_no: str
    customer_id: int
    shipment_date: date
    status: Optional[str] = "preparing"
    total_quantity: Optional[int] = 0
    total_amount: Optional[int] = 0
    recipient_name: Optional[str] = None
    shipping_address: Optional[str] = None
    notes: Optional[str] = None


class ShipmentCreate(ShipmentBase):
    pass


class ShipmentUpdate(BaseModel):
    shipment_no: Optional[str] = None
    customer_id: Optional[int] = None
    shipment_date: Optional[date] = None
    status: Optional[str] = None
    recipient_name: Optional[str] = None
    shipping_address: Optional[str] = None
    notes: Optional[str] = None


class ShipmentResponse(ShipmentBase):
    shipment_id: int
    is_deleted: int

    class Config:
        from_attributes = True


class ShipmentItemBase(BaseModel):
    shipment_id: int
    product_id: int
    quantity: int
    unit_price: Optional[int] = 0
    amount: Optional[int] = 0
    notes: Optional[str] = None


class ShipmentItemCreate(ShipmentItemBase):
    pass


class ShipmentItemUpdate(BaseModel):
    product_id: Optional[int] = None
    quantity: Optional[int] = None
    unit_price: Optional[int] = None
    amount: Optional[int] = None
    notes: Optional[str] = None


class ShipmentItemResponse(ShipmentItemBase):
    shipment_item_id: int

    class Config:
        from_attributes = True
