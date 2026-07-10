from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.session import get_db
from app.models.shipment import Shipment, ShipmentItem
from app.schemas.shipment import (
    ShipmentCreate,
    ShipmentItemCreate,
    ShipmentItemResponse,
    ShipmentItemUpdate,
    ShipmentResponse,
    ShipmentUpdate,
)

router = APIRouter(prefix="/shipments", tags=["Shipments"])


@router.get("/", response_model=list[ShipmentResponse])
def get_shipments(db: Session = Depends(get_db)):
    return db.query(Shipment).filter(Shipment.is_deleted == 0).all()


@router.post("/", response_model=ShipmentResponse)
def create_shipment(shipment: ShipmentCreate, db: Session = Depends(get_db)):
    new_shipment = Shipment(**shipment.model_dump())
    db.add(new_shipment)
    db.commit()
    db.refresh(new_shipment)
    return new_shipment


@router.get("/{shipment_id}", response_model=ShipmentResponse)
def get_shipment(shipment_id: int, db: Session = Depends(get_db)):
    shipment = db.query(Shipment).filter(
        Shipment.shipment_id == shipment_id,
        Shipment.is_deleted == 0
    ).first()

    if not shipment:
        raise HTTPException(status_code=404, detail="Shipment not found")

    return shipment


@router.put("/{shipment_id}", response_model=ShipmentResponse)
def update_shipment(
    shipment_id: int,
    shipment_update: ShipmentUpdate,
    db: Session = Depends(get_db)
):
    shipment = db.query(Shipment).filter(
        Shipment.shipment_id == shipment_id,
        Shipment.is_deleted == 0
    ).first()

    if not shipment:
        raise HTTPException(status_code=404, detail="Shipment not found")

    for key, value in shipment_update.model_dump(exclude_unset=True).items():
        setattr(shipment, key, value)

    db.commit()
    db.refresh(shipment)
    return shipment


@router.delete("/{shipment_id}")
def delete_shipment(shipment_id: int, db: Session = Depends(get_db)):
    shipment = db.query(Shipment).filter(
        Shipment.shipment_id == shipment_id,
        Shipment.is_deleted == 0
    ).first()

    if not shipment:
        raise HTTPException(status_code=404, detail="Shipment not found")

    shipment.is_deleted = 1
    db.commit()

    return {"message": "Shipment deleted successfully"}


@router.get("/{shipment_id}/items", response_model=list[ShipmentItemResponse])
def get_shipment_items(shipment_id: int, db: Session = Depends(get_db)):
    return db.query(ShipmentItem).filter(
        ShipmentItem.shipment_id == shipment_id
    ).all()


@router.post("/{shipment_id}/items", response_model=ShipmentItemResponse)
def create_shipment_item(
    shipment_id: int,
    item: ShipmentItemCreate,
    db: Session = Depends(get_db)
):
    shipment = db.query(Shipment).filter(
        Shipment.shipment_id == shipment_id,
        Shipment.is_deleted == 0
    ).first()

    if not shipment:
        raise HTTPException(status_code=404, detail="Shipment not found")

    item_data = item.model_dump()
    item_data["shipment_id"] = shipment_id
    new_item = ShipmentItem(**item_data)
    db.add(new_item)
    db.commit()
    db.refresh(new_item)
    return new_item


@router.put("/items/{shipment_item_id}", response_model=ShipmentItemResponse)
def update_shipment_item(
    shipment_item_id: int,
    item_update: ShipmentItemUpdate,
    db: Session = Depends(get_db)
):
    item = db.query(ShipmentItem).filter(
        ShipmentItem.shipment_item_id == shipment_item_id
    ).first()

    if not item:
        raise HTTPException(status_code=404, detail="Shipment item not found")

    for key, value in item_update.model_dump(exclude_unset=True).items():
        setattr(item, key, value)

    db.commit()
    db.refresh(item)
    return item


@router.delete("/items/{shipment_item_id}")
def delete_shipment_item(shipment_item_id: int, db: Session = Depends(get_db)):
    item = db.query(ShipmentItem).filter(
        ShipmentItem.shipment_item_id == shipment_item_id
    ).first()

    if not item:
        raise HTTPException(status_code=404, detail="Shipment item not found")

    db.delete(item)
    db.commit()

    return {"message": "Shipment item deleted successfully"}
