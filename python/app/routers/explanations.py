"""AI explanation endpoint: concept explainer."""

from fastapi import APIRouter

from app.schemas.models import (
    ExplainConceptRequest,
    ExplainConceptResponse,
)
from app.dspy_modules.concept_explainer import concept_explainer

router = APIRouter()


@router.post("/explain-concept", response_model=ExplainConceptResponse)
async def explain_concept(req: ExplainConceptRequest):
    result = concept_explainer(
        concept=req.concept,
        difficulty_level=req.difficulty_level.value,
    )

    related = [c.strip() for c in result.related_concepts.split(",")]

    return ExplainConceptResponse(
        explanation=result.explanation,
        analogy=result.analogy,
        related_concepts=related,
    )
