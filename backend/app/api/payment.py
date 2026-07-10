from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import func
from sqlalchemy.orm import Session

from app.database.session import get_db
from app.models.invoice import Invoice
from app.models.payment import Payment
from app.schemas.payment import PaymentCreate, PaymentResponse, PaymentUpdate

router = APIRouter(prefix="/payments", tags=["Payments"])


def refresh_invoice_payment_status(db: Session, invoice_id: int | None):
    if invoice_id is None:
        return

    invoice = db.query(Invoice).filter(
        Invoice.invoice_id == invoice_id,
        Invoice.is_deleted == 0
    ).first()

    if not invoice:
        return

    paid_amount = db.query(func.coalesce(func.sum(Payment.payment_amount), 0)).filter(
        Payment.invoice_id == invoice_id
    ).scalar()

    invoice.paid_amount = int(paid_amount or 0)
    if invoice.paid_amount <= 0:
        invoice.payment_status = "unpaid"
    elif invoice.paid_amount >= (invoice.amount or 0):
        invoice.payment_status = "paid"
    else:
        invoice.payment_status = "partial"


@router.get("/", response_model=list[PaymentResponse])
def get_payments(db: Session = Depends(get_db)):
    return db.query(Payment).all()


@router.post("/", response_model=PaymentResponse)
def create_payment(payment: PaymentCreate, db: Session = Depends(get_db)):
    if payment.invoice_id is not None:
        invoice = db.query(Invoice).filter(
            Invoice.invoice_id == payment.invoice_id,
            Invoice.is_deleted == 0
        ).first()
        if not invoice:
            raise HTTPException(status_code=404, detail="Invoice not found")

    new_payment = Payment(**payment.model_dump())
    db.add(new_payment)
    db.flush()
    refresh_invoice_payment_status(db, new_payment.invoice_id)
    db.commit()
    db.refresh(new_payment)
    return new_payment


@router.get("/{payment_id}", response_model=PaymentResponse)
def get_payment(payment_id: int, db: Session = Depends(get_db)):
    payment = db.query(Payment).filter(Payment.payment_id == payment_id).first()

    if not payment:
        raise HTTPException(status_code=404, detail="Payment not found")

    return payment


@router.put("/{payment_id}", response_model=PaymentResponse)
def update_payment(
    payment_id: int,
    payment_update: PaymentUpdate,
    db: Session = Depends(get_db)
):
    payment = db.query(Payment).filter(Payment.payment_id == payment_id).first()

    if not payment:
        raise HTTPException(status_code=404, detail="Payment not found")

    old_invoice_id = payment.invoice_id
    for key, value in payment_update.model_dump(exclude_unset=True).items():
        setattr(payment, key, value)

    refresh_invoice_payment_status(db, old_invoice_id)
    refresh_invoice_payment_status(db, payment.invoice_id)
    db.commit()
    db.refresh(payment)
    return payment


@router.delete("/{payment_id}")
def delete_payment(payment_id: int, db: Session = Depends(get_db)):
    payment = db.query(Payment).filter(Payment.payment_id == payment_id).first()

    if not payment:
        raise HTTPException(status_code=404, detail="Payment not found")

    invoice_id = payment.invoice_id
    db.delete(payment)
    refresh_invoice_payment_status(db, invoice_id)
    db.commit()

    return {"message": "Payment deleted successfully"}
