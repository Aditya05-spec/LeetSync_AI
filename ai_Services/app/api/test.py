from fastapi import APIRouter
from app.models.generation import SubmissionRequest
from app.services.llm_service import test_generation

router = APIRouter()

@router.post("/generate")
def generate(request: SubmissionRequest):

    output = test_generation(
        request.problemTitle,
        request.problemSlug,
        request.language,
        request.code
    )

    return {
        "success": True,
        "analysis": output
    }