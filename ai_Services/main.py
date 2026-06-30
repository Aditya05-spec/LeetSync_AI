from fastapi import FastAPI
from app.api.test import router as test_router

app = FastAPI(
    title="LeetSync AI",
    version="1.0.0"
)

# @app.get("/")
# def home():
#     return {
#         "message": "LeetSync AI Service Running"
#     }


app.include_router(test_router)