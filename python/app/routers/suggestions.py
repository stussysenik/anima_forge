"""AI suggestion endpoints: recipe generation, code generation, path recommendations."""

import json

from fastapi import APIRouter, HTTPException

from app.schemas.models import (
    SuggestRecipeRequest,
    SuggestRecipeResponse,
    GenerateCodeRequest,
    GenerateCodeResponse,
    RecommendPathsRequest,
    RecommendPathsResponse,
    Language,
    Runtime,
    Difficulty,
    PreviewType,
)
from app.services.rails_client import rails_client
from app.dspy_modules.recipe_generator import recipe_generator
from app.dspy_modules.code_generator import code_generator
from app.dspy_modules.path_recommender import path_recommender

router = APIRouter()


@router.post("/suggest-recipe", response_model=SuggestRecipeResponse)
async def suggest_recipe(req: SuggestRecipeRequest):
    try:
        category = await rails_client.get_category(req.category_slug)
    except Exception as e:
        raise HTTPException(status_code=404, detail=f"Category not found: {e}")

    existing = ", ".join(r["title"] for r in category.get("recipes", []))

    result = recipe_generator(
        category_name=category["category_theory_name"],
        category_description=category["description"],
        existing_recipes=existing or "None yet",
        style_hints=req.style_hints or "",
    )

    tags = [t.strip() for t in result.tags.split(",")]
    try:
        params = json.loads(result.parameters)
    except (json.JSONDecodeError, TypeError):
        params = []

    return SuggestRecipeResponse(
        title=result.title,
        slug=result.slug,
        difficulty=Difficulty(int(result.difficulty)),
        concept_explanation=result.concept_explanation,
        preview_type=PreviewType(result.preview_type),
        tags=tags,
        parameter_suggestions=params,
    )


@router.post("/generate-code", response_model=GenerateCodeResponse)
async def generate_code(req: GenerateCodeRequest):
    try:
        recipe = await rails_client.get_recipe(req.recipe_slug)
    except Exception as e:
        raise HTTPException(status_code=404, detail=f"Recipe not found: {e}")

    params_json = json.dumps(recipe.get("parameter_definitions", []))

    result = code_generator(
        recipe_title=recipe["title"],
        recipe_concept=recipe.get("concept_explanation", ""),
        parameters=params_json,
        language=req.language.value,
        context=req.context or "",
    )

    return GenerateCodeResponse(
        language=req.language,
        label=result.label,
        source_code=result.source_code,
        explanation=result.explanation,
        runtime=Runtime(result.runtime),
    )


@router.post("/recommend-paths", response_model=RecommendPathsResponse)
async def recommend_paths(req: RecommendPathsRequest):
    recipes = []
    for slug in req.recipe_slugs:
        try:
            r = await rails_client.get_recipe(slug)
            recipes.append({
                "title": r["title"],
                "slug": r["slug"],
                "difficulty": r["difficulty"],
                "category_id": r["category_id"],
            })
        except Exception:
            continue

    if not recipes:
        raise HTTPException(status_code=400, detail="No valid recipes found")

    result = path_recommender(
        recipe_list=json.dumps(recipes),
    )

    try:
        paths = json.loads(result.paths)
    except (json.JSONDecodeError, TypeError):
        paths = []

    return RecommendPathsResponse(paths=paths, reasoning=result.reasoning)
