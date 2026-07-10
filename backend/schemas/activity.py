from datetime import datetime
from typing import Optional

from pydantic import BaseModel


class ActivityBase(BaseModel):
    customer_id: int
    user_id: Optional[int] = None
    activity_type: Optional[str] = "visit"
    visit_date: Optional[datetime] = None
    phone_call: Optional[str] = None
    email: Optional[str] = None
    notes: Optional[str] = None
    next_visit: Optional[datetime] = None
    follow_up_status: Optional[str] = "open"


class ActivityCreate(ActivityBase):
    pass


class ActivityUpdate(BaseModel):
    customer_id: Optional[int] = None
    user_id: Optional[int] = None
    activity_type: Optional[str] = None
    visit_date: Optional[datetime] = None
    phone_call: Optional[str] = None
    email: Optional[str] = None
    notes: Optional[str] = None
    next_visit: Optional[datetime] = None
    follow_up_status: Optional[str] = None


class ActivityResponse(ActivityBase):
    activity_id: int
    is_deleted: int

    class Config:
        from_attributes = True
