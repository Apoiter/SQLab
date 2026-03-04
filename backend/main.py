"""
main.py — SQLab FastAPI backend.
Provides sandboxed SQL execution, dataset loading, and AI-powered query explanation.
"""

import uuid
import os
from contextlib import asynccontextmanager

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv

from db_manager import seed_session, get_schema, run_query
from datasets import DATASETS
from query_explainer import explain_query

load_dotenv()

FRONTEND_URL = os.getenv("FRONTEND_URL", "http://localhost:5173")


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup
    print("SQLab backend starting up...")
    yield
    # Shutdown
    print("SQLab backend shutting down.")


app = FastAPI(
    title="SQLab API",
    description="Sandboxed SQL learning playground backend",
    version="1.0.0",
    lifespan=lifespan,
)

# CORS — allow the Vite dev server and any configured frontend URL
app.add_middleware(
    CORSMiddleware,
    allow_origins=[FRONTEND_URL, "http://localhost:5173", "http://localhost:4173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ── Request/Response Models ──────────────────────────────────────────────────

class SessionResponse(BaseModel):
    session_id: str


class DatasetLoadRequest(BaseModel):
    session_id: str
    dataset: str  # "ipl" | "bollywood" | "zomato"


class DatasetLoadResponse(BaseModel):
    schema: dict[str, list[str]]
    message: str


class QueryRunRequest(BaseModel):
    session_id: str
    query: str


class QueryRunResponse(BaseModel):
    columns: list[str]
    rows: list[list]
    runtime_ms: int
    error: str | None = None


class QueryExplainRequest(BaseModel):
    session_id: str
    query: str
    dataset: str


class QueryExplainResponse(BaseModel):
    explanation: str


# ── Endpoints ────────────────────────────────────────────────────────────────

@app.post("/api/session/create", response_model=SessionResponse)
async def create_session():
    """Create a new anonymous session with a UUID."""
    session_id = str(uuid.uuid4())
    return SessionResponse(session_id=session_id)


@app.post("/api/dataset/load", response_model=DatasetLoadResponse)
async def load_dataset(body: DatasetLoadRequest):
    """Seed the session's in-memory SQLite DB with the chosen dataset."""
    dataset_key = body.dataset.lower()
    if dataset_key not in DATASETS:
        raise HTTPException(
            status_code=400,
            detail=f"Unknown dataset '{body.dataset}'. Choose from: {list(DATASETS.keys())}",
        )

    dataset = DATASETS[dataset_key]
    try:
        seed_session(body.session_id, dataset["seed"])
        schema = get_schema(body.session_id)
        return DatasetLoadResponse(
            schema=schema,
            message=f"Dataset '{dataset_key}' loaded successfully.",
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to seed dataset: {str(e)}")


@app.post("/api/query/run", response_model=QueryRunResponse)
async def run_user_query(body: QueryRunRequest):
    """Run a user's SQL query in their sandboxed session."""
    if not body.query.strip():
        raise HTTPException(status_code=400, detail="Query cannot be empty.")

    result = run_query(body.session_id, body.query)
    return QueryRunResponse(**result)


@app.post("/api/query/explain", response_model=QueryExplainResponse)
async def explain_user_query(body: QueryExplainRequest):
    """Use Claude AI to explain what a SQL query does."""
    if not body.query.strip():
        raise HTTPException(status_code=400, detail="Query cannot be empty.")

    try:
        explanation = await explain_query(body.session_id, body.query, body.dataset)
        return QueryExplainResponse(explanation=explanation)
    except ValueError as e:
        raise HTTPException(status_code=503, detail=str(e))
    except Exception as e:
        raise HTTPException(
            status_code=500, detail=f"AI explanation failed: {str(e)}"
        )


@app.get("/api/challenges/{dataset}")
async def get_challenges(dataset: str):
    """Return all challenges for a given dataset (served from frontend but available here too)."""
    dataset_key = dataset.lower()
    if dataset_key not in DATASETS:
        raise HTTPException(status_code=404, detail=f"Dataset '{dataset}' not found.")
    # Challenges are defined in the frontend — return a pointer
    return {
        "dataset": dataset_key,
        "message": "Challenges are defined in the frontend challenges.js file.",
    }


@app.get("/health")
async def health_check():
    return {"status": "ok", "service": "SQLab API"}
