from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.session import get_db
from app.models.opportunity import Opportunity
from app.schemas.opportunity import (
    OpportunityCreate,
    OpportunityResponse,
    OpportunityUpdate,
)

router = APIRouter(prefix="/opportunities", tags=["Opportunities"])


@router.get("/", response_model=list[OpportunityResponse])
def get_opportunities(db: Session = Depends(get_db)):
    return db.query(Opportunity).filter(Opportunity.is_deleted == 0).all()


@router.post("/", response_model=OpportunityResponse)
def create_opportunity(
    opportunity: OpportunityCreate,
    db: Session = Depends(get_db)
):
    new_opportunity = Opportunity(**opportunity.model_dump())
    db.add(new_opportunity)
    db.commit()
    db.refresh(new_opportunity)
    return new_opportunity


@router.get("/{opportunity_id}", response_model=OpportunityResponse)
def get_opportunity(opportunity_id: int, db: Session = Depends(get_db)):
    opportunity = db.query(Opportunity).filter(
        Opportunity.opportunity_id == opportunity_id,
        Opportunity.is_deleted == 0
    ).first()

    if not opportunity:
        raise HTTPException(status_code=404, detail="Opportunity not found")

    return opportunity


@router.put("/{opportunity_id}", response_model=OpportunityResponse)
def update_opportunity(
    opportunity_id: int,
    opportunity_update: OpportunityUpdate,
    db: Session = Depends(get_db)
):
    opportunity = db.query(Opportunity).filter(
        Opportunity.opportunity_id == opportunity_id,
        Opportunity.is_deleted == 0
    ).first()

    if not opportunity:
        raise HTTPException(status_code=404, detail="Opportunity not found")

    for key, value in opportunity_update.model_dump(exclude_unset=True).items():
        setattr(opportunity, key, value)

    db.commit()
    db.refresh(opportunity)
    return opportunity


@router.delete("/{opportunity_id}")
def delete_opportunity(opportunity_id: int, db: Session = Depends(get_db)):
    opportunity = db.query(Opportunity).filter(
        Opportunity.opportunity_id == opportunity_id,
        Opportunity.is_deleted == 0
    ).first()

    if not opportunity:
        raise HTTPException(status_code=404, detail="Opportunity not found")

    opportunity.is_deleted = 1
    db.commit()

    return {"message": "Opportunity deleted successfully"}
