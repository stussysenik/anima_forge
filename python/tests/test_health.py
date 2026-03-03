"""Test the health endpoint and basic app setup."""

import pytest
from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_health_check():
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json() == {"status": "ok"}


def test_cors_headers():
    response = client.options(
        "/health",
        headers={
            "Origin": "http://localhost:3001",
            "Access-Control-Request-Method": "GET",
        },
    )
    assert response.status_code == 200


def test_suggest_recipe_requires_body():
    response = client.post("/ai/suggest-recipe")
    assert response.status_code == 422


def test_generate_code_requires_body():
    response = client.post("/ai/generate-code")
    assert response.status_code == 422


def test_explain_concept_requires_body():
    response = client.post("/ai/explain-concept")
    assert response.status_code == 422


def test_recommend_paths_requires_body():
    response = client.post("/ai/recommend-paths")
    assert response.status_code == 422
