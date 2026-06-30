from pydantic import BaseModel

class SubmissionRequest(BaseModel):
    problemTitle: str
    problemSlug: str
    language: str
    code: str