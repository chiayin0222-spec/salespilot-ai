from typing import Optional
from pydantic import BaseModel


class InventoryBase(BaseModel):
    product_id: int
    warehouse: Optional[str] = "Main Warehouse"
    current_stock: Optional[int] = 0
    safety_stock: Optional[int] = 0
    in_transit: Optional[int] = 0
    reserved_stock: Optional[int] = 0
    available_stock: Optional[int] = 0
    notes: Optional[str] = None


class InventoryCreate(InventoryBase):
    pass


class InventoryUpdate(BaseModel):
    warehouse: Optional[str] = None
    current_stock: Optional[int] = None
    safety_stock: Optional[int] = None
    in_transit: Optional[int] = None
    reserved_stock: Optional[int] = None
    available_stock: Optional[int] = None
    notes: Optional[str] = None


class InventoryResponse(InventoryBase):
    inventory_id: int
    is_deleted: int

    class Config:
        from_attributes = True