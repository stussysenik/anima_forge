"""Test Pydantic schema validation."""

import pytest

from app.schemas.models import (
    SuggestRecipeRequest,
    GenerateCodeRequest,
    ExplainConceptRequest,
    RecommendPathsRequest,
    Difficulty,
    Language,
)


def test_suggest_recipe_request_valid():
    req = SuggestRecipeRequest(category_slug="objects")
    assert req.category_slug == "objects"
    assert req.style_hints is None


def test_suggest_recipe_request_with_hints():
    req = SuggestRecipeRequest(category_slug="morphisms", style_hints="focus on easing")
    assert req.style_hints == "focus on easing"


def test_generate_code_request_valid():
    req = GenerateCodeRequest(recipe_slug="position-tween", language=Language.javascript)
    assert req.language == Language.javascript


def test_explain_concept_request_defaults():
    req = ExplainConceptRequest(concept="functors")
    assert req.difficulty_level == Difficulty.beginner


def test_recommend_paths_request():
    req = RecommendPathsRequest(recipe_slugs=["position-tween", "linear-interpolation"])
    assert len(req.recipe_slugs) == 2
