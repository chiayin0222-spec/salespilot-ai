from typing import Optional
from pydantic import BaseModel


class ProductBase(BaseModel):
    product_name: str
    category: Optional[str] = None
    model_number: Optional[str] = None
    description: Optional[str] = None
    unit: Optional[str] = None
    standard_price: Optional[int] = None
    cost: Optional[int] = None
    standard_cycle_days: Optional[int] = None
    stock_quantity: Optional[int] = 0
    in_transit_quantity: Optional[int] = 0
    accepted_order_quantity: Optional[int] = 0
    next_restock_date: Optional[str] = None
    safety_stock_quantity: Optional[int] = 0
    is_active: Optional[int] = 1
    notes: Optional[str] = None


class ProductCreate(ProductBase):
    pass


class ProductUpdate(BaseModel):
    product_name: Optional[str] = None
    category: Optional[str] = None
    model_number: Optional[str] = None
    description: Optional[str] = None
    unit: Optional[str] = None
    standard_price: Optional[int] = None
    cost: Optional[int] = None
    standard_cycle_days: Optional[int] = None
    stock_quantity: Optional[int] = None
    in_transit_quantity: Optional[int] = None
    accepted_order_quantity: Optional[int] = None
    next_restock_date: Optional[str] = None
    safety_stock_quantity: Optional[int] = None
    is_active: Optional[int] = None
    notes: Optional[str] = None


class ProductResponse(ProductBase):
    product_id: int
    is_deleted: int

    class Config:
        from_attributes = True
