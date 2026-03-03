"""HTTP client for the Rails JSON API."""

import httpx

from app.config import settings


class RailsClient:
    def __init__(self, base_url: str | None = None):
        self.base_url = base_url or settings.rails_api_url

    async def get_categories(self) -> list[dict]:
        async with httpx.AsyncClient() as client:
            resp = await client.get(f"{self.base_url}/categories")
            resp.raise_for_status()
            return resp.json()["data"]

    async def get_category(self, slug: str) -> dict:
        async with httpx.AsyncClient() as client:
            resp = await client.get(f"{self.base_url}/categories/{slug}")
            resp.raise_for_status()
            return resp.json()["data"]

    async def get_recipes(self) -> list[dict]:
        async with httpx.AsyncClient() as client:
            resp = await client.get(f"{self.base_url}/recipes")
            resp.raise_for_status()
            return resp.json()["data"]

    async def get_recipe(self, slug: str) -> dict:
        async with httpx.AsyncClient() as client:
            resp = await client.get(f"{self.base_url}/recipes/{slug}")
            resp.raise_for_status()
            return resp.json()["data"]

    async def get_learning_paths(self) -> list[dict]:
        async with httpx.AsyncClient() as client:
            resp = await client.get(f"{self.base_url}/learning_paths")
            resp.raise_for_status()
            return resp.json()["data"]


rails_client = RailsClient()
