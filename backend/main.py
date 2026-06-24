from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_methods=["POST"],
    allow_headers=["*"],
)


class OperationRequest(BaseModel):
    a: float
    b: float


class OperationResponse(BaseModel):
    result: float


@app.post("/add", response_model=OperationResponse)
def add(req: OperationRequest):
    return OperationResponse(result=req.a + req.b)


@app.post("/subtract", response_model=OperationResponse)
def subtract(req: OperationRequest):
    return OperationResponse(result=req.a - req.b)
