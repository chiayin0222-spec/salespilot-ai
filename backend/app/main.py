import os
from pathlib import Path

from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles

from app.api.customer import router as customer_router
from app.api.product import router as product_router
from app.api.inventory import router as inventory_router
from app.api.activity import router as activity_router
from app.api.opportunity import router as opportunity_router
from app.api.shipment import router as shipment_router
from app.api.invoice import router as invoice_router
from app.api.payment import router as payment_router
from app.api.industry_news import router as industry_news_router

BASE_DIR = Path(__file__).resolve().parents[2]
FRONTEND_DIR = BASE_DIR / "frontend"
DEMO_PATH = os.getenv("DEMO_PATH", "demo-salespilot-8x3k9m").strip("/")

if not DEMO_PATH:
    raise ValueError("DEMO_PATH must not be empty")

app = FastAPI(
    title="SalesPilot AI",
    version="2.0.0"
)

app.include_router(customer_router)
app.include_router(product_router)
app.include_router(inventory_router)
app.include_router(activity_router)
app.include_router(opportunity_router)
app.include_router(shipment_router)
app.include_router(invoice_router)
app.include_router(payment_router)
app.include_router(industry_news_router)
app.mount(
    f"/{DEMO_PATH}",
    StaticFiles(directory=FRONTEND_DIR, html=True),
    name="frontend",
)


@app.get("/")
def root():
    return {"message": "SalesPilot AI Demo"}


@app.get("/health")
def health():
    return {"status": "ok", "service": "SalesPilot AI"}
