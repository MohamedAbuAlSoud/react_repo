from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routers import courses

app = FastAPI(
    title="Course Management API",
    description="Backend API built with FastAPI for React Integration",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 1. Root Endpoint 
@app.get("/")
def home():
    return {"message": "Welcome to the Course Management API"}
app.include_router(courses.router)