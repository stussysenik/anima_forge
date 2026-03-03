from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routers import suggestions, explanations

app = FastAPI(
    title="AnimaForge AI Service",
    description="DSPy-powered AI for animation recipe generation and concept explanation",
    version="0.1.0",
)

# CORS — allow Rails dev server
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://localhost:3001",
        "http://127.0.0.1:3000",
        "http://127.0.0.1:3001",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(suggestions.router, prefix="/ai", tags=["suggestions"])
app.include_router(explanations.router, prefix="/ai", tags=["explanations"])


@app.get("/health")
async def health_check():
    return {"status": "ok"}
