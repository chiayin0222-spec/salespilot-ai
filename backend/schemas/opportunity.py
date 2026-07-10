from datetime import date
from typing import Optional

from pydantic import BaseModel


class OpportunityBase(BaseModel):
    customer_id: int
    owner_user_id: Optional[int] = None
    opportunity_name: str
    product_id: Optional[int] = None
    expected_amount: Optional[int] = 0
    expected_close_date: Optional[date] = None
    probability: Optional[int] = 0
    stage: Optional[str] = "new"
    ai_probability: Optional[int] = None


class OpportunityCreate(OpportunityBase):
    pass


class OpportunityUpdate(BaseModel):
    customer_id: Optional[int] = None
    owner_user_id: Optional[int] = None
    opportunity_name: Optional[str] = None
    product_id: Optional[int] = None
    expected_amount: Optional[int] = None
    expected_close_date: Optional[date] = None
    probability: Optional[int] = None
    stage: Optional[str] = None
    ai_probability: Optional[int] = None


class OpportunityResponse(OpportunityBase):
    opportunity_id: int
    is_deleted: int

    class Config:
        from_attributes = True
