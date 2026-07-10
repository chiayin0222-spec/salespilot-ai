from typing import Optional
from pydantic import BaseModel


class CustomerBase(BaseModel):
    company_name: str
    tax_id: Optional[str] = None
    contact_person: Optional[str] = None
    address: Optional[str] = None
    business_hours: Optional[str] = None
    revisit_cycle: Optional[int] = None
    industry_type: Optional[str] = None
    customer_products: Optional[str] = None
    customer_tags: Optional[str] = None
    holiday_info: Optional[str] = None
    capital_amount: Optional[int] = None
    market_type: Optional[str] = None
    customer_level: Optional[str] = "C"
    customer_status: Optional[str] = "active"
    owner_user_id: Optional[int] = None
    latitude: Optional[float] = None
    longitude: Optional[float] = None
    notes: Optional[str] = None


class CustomerCreate(CustomerBase):
    pass


class CustomerUpdate(BaseModel):
    company_name: Optional[str] = None
    tax_id: Optional[str] = None
    contact_person: Optional[str] = None
    address: Optional[str] = None
    business_hours: Optional[str] = None
    revisit_cycle: Optional[int] = None
    industry_type: Optional[str] = None
    customer_products: Optional[str] = None
    customer_tags: Optional[str] = None
    holiday_info: Optional[str] = None
    capital_amount: Optional[int] = None
    market_type: Optional[str] = None
    customer_level: Optional[str] = None
    customer_status: Optional[str] = None
    owner_user_id: Optional[int] = None
    latitude: Optional[float] = None
    longitude: Optional[float] = None
    notes: Optional[str] = None


class CustomerResponse(CustomerBase):
    customer_id: int
    is_deleted: int

    class Config:
        from_attributes = True
