from fastapi import FastAPI

from app.api.customer import router as customer_router

app = FastAPI(
    title="SalesPilot AI",
    version="1.0.0"
)

app.include_router(customer_router)


@app.get("/")
def root():
    return {
        "message": "Welcome to SalesPilot AI 🚀"
    }