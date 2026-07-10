from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.session import get_db
from app.models.activity import Activity
from app.schemas.activity import ActivityCreate, ActivityResponse, ActivityUpdate

router = APIRouter(prefix="/activities", tags=["Activities"])


@router.get("/", response_model=list[ActivityResponse])
def get_activities(db: Session = Depends(get_db)):
    return db.query(Activity).filter(Activity.is_deleted == 0).all()


@router.post("/", response_model=ActivityResponse)
def create_activity(activity: ActivityCreate, db: Session = Depends(get_db)):
    new_activity = Activity(**activity.model_dump())
    db.add(new_activity)
    db.commit()
    db.refresh(new_activity)
    return new_activity


@router.get("/{activity_id}", response_model=ActivityResponse)
def get_activity(activity_id: int, db: Session = Depends(get_db)):
    activity = db.query(Activity).filter(
        Activity.activity_id == activity_id,
        Activity.is_deleted == 0
    ).first()

    if not activity:
        raise HTTPException(status_code=404, detail="Activity not found")

    return activity


@router.put("/{activity_id}", response_model=ActivityResponse)
def update_activity(
    activity_id: int,
    activity_update: ActivityUpdate,
    db: Session = Depends(get_db)
):
    activity = db.query(Activity).filter(
        Activity.activity_id == activity_id,
        Activity.is_deleted == 0
    ).first()

    if not activity:
        raise HTTPException(status_code=404, detail="Activity not found")

    for key, value in activity_update.model_dump(exclude_unset=True).items():
        setattr(activity, key, value)

    db.commit()
    db.refresh(activity)
    return activity


@router.delete("/{activity_id}")
def delete_activity(activity_id: int, db: Session = Depends(get_db)):
    activity = db.query(Activity).filter(
        Activity.activity_id == activity_id,
        Activity.is_deleted == 0
    ).first()

    if not activity:
        raise HTTPException(status_code=404, detail="Activity not found")

    activity.is_deleted = 1
    db.commit()

    return {"message": "Activity deleted successfully"}
