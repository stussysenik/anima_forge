"""Pydantic models mirroring the Zod schemas in the JS layer."""

from __future__ import annotations

from enum import Enum
from typing import Literal

from pydantic import BaseModel


class ParamType(str, Enum):
    range = "range"
    number = "number"
    select = "select"
    color = "color"
    toggle = "toggle"


class Difficulty(int, Enum):
    beginner = 1
    intermediate = 2
    advanced = 3


class PreviewType(str, Enum):
    threejs = "threejs"
    canvas2d = "canvas2d"
    remotion = "remotion"


class Language(str, Enum):
    javascript = "javascript"
    wgsl = "wgsl"
    zig = "zig"
    lua = "lua"
    ruby = "ruby"


class Runtime(str, Enum):
    browser = "browser"
    wasm = "wasm"
    lua_vm = "lua_vm"
    server = "server"


class Relationship(str, Enum):
    next = "next"
    prerequisite = "prerequisite"
    extends = "extends"
    alternative = "alternative"


# --- Request/Response models for AI endpoints ---


class SuggestRecipeRequest(BaseModel):
    category_slug: str
    style_hints: str | None = None


class SuggestRecipeResponse(BaseModel):
    title: str
    slug: str
    difficulty: Difficulty
    concept_explanation: str
    preview_type: PreviewType
    tags: list[str]
    parameter_suggestions: list[dict]


class GenerateCodeRequest(BaseModel):
    recipe_slug: str
    language: Language
    context: str | None = None


class GenerateCodeResponse(BaseModel):
    language: Language
    label: str
    source_code: str
    explanation: str
    runtime: Runtime


class RecommendPathsRequest(BaseModel):
    recipe_slugs: list[str]


class RecommendPathsResponse(BaseModel):
    paths: list[dict]
    reasoning: str


class ExplainConceptRequest(BaseModel):
    concept: str
    difficulty_level: Difficulty = Difficulty.beginner


class ExplainConceptResponse(BaseModel):
    explanation: str
    analogy: str
    related_concepts: list[str]
