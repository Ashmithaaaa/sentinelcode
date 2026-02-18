from fastapi import APIRouter
from pydantic import BaseModel

from app.services.analyzer_service import analyze_code
from app.services.teaching_service import teach_code
from app.services.rewrite_service import rewrite_code
from app.services.predict_service import predict_code


router = APIRouter()

class CodeRequest(BaseModel):
    code: str
    language: str

@router.post("/analyze")
def analyze(req: CodeRequest):
    return analyze_code(req.code, req.language)

@router.post("/teach")
def teach(req: CodeRequest):
    return teach_code(req.code, req.language)

@router.post("/rewrite")
def rewrite(req: CodeRequest):
    return rewrite_code(req.code, req.language)

@router.post("/predict")
def predict(req: CodeRequest):
    return predict_code(req.code, req.language)

