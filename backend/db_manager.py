"""
db_manager.py — Session-based SQLite sandboxing.
Each session_id gets its own isolated in-memory SQLite connection.
"""

import sqlite3
import time
import re
from typing import Any

# Maps session_id -> sqlite3.Connection
_sessions: dict[str, sqlite3.Connection] = {}


def get_or_create_session(session_id: str) -> sqlite3.Connection:
    """Return existing or create a new in-memory SQLite connection for the session."""
    if session_id not in _sessions:
        conn = sqlite3.connect(":memory:", check_same_thread=False)
        conn.row_factory = sqlite3.Row
        _sessions[session_id] = conn
    return _sessions[session_id]


def seed_session(session_id: str, seed_sql: str) -> None:
    """Drop existing tables and reseed the session database with dataset SQL."""
    conn = get_or_create_session(session_id)
    # Execute the full seed script (DDL + inserts)
    conn.executescript(seed_sql)
    conn.commit()


def get_schema(session_id: str) -> dict[str, list[str]]:
    """Introspect the live schema from a session's SQLite DB."""
    conn = get_or_create_session(session_id)
    cursor = conn.execute(
        "SELECT name FROM sqlite_master WHERE type='table' ORDER BY name"
    )
    tables = [row[0] for row in cursor.fetchall()]

    schema: dict[str, list[str]] = {}
    for table in tables:
        col_cursor = conn.execute(f"PRAGMA table_info({table})")
        schema[table] = [row[1] for row in col_cursor.fetchall()]  # row[1] = column name

    return schema


# Only SELECT statements are allowed from user queries
_ALLOWED_PATTERN = re.compile(
    r"^\s*(SELECT|WITH|EXPLAIN)\b",
    re.IGNORECASE | re.MULTILINE,
)

_BLOCKED_KEYWORDS = re.compile(
    r"\b(DROP|DELETE|INSERT|UPDATE|CREATE|ALTER|ATTACH|DETACH|PRAGMA|REPLACE|TRUNCATE)\b",
    re.IGNORECASE,
)


def is_query_allowed(query: str) -> tuple[bool, str]:
    """
    Validate that the query is read-only.
    Returns (allowed: bool, reason: str).
    """
    stripped = query.strip()
    if not _ALLOWED_PATTERN.match(stripped):
        return False, "Only SELECT queries are allowed. Destructive SQL (DROP, INSERT, DELETE, etc.) is not permitted."
    if _BLOCKED_KEYWORDS.search(stripped):
        return False, "Query contains disallowed keywords. Only read-only SELECT statements are permitted."
    return True, ""


def run_query(session_id: str, query: str) -> dict[str, Any]:
    """
    Execute a validated SELECT query in the sandboxed session.
    Returns { columns, rows, runtime_ms, error }.
    """
    allowed, reason = is_query_allowed(query)
    if not allowed:
        return {"columns": [], "rows": [], "runtime_ms": 0, "error": reason}

    conn = get_or_create_session(session_id)
    start = time.perf_counter()
    try:
        cursor = conn.execute(query)
        columns = [desc[0] for desc in cursor.description] if cursor.description else []
        rows = [list(row) for row in cursor.fetchall()]
        elapsed_ms = int((time.perf_counter() - start) * 1000)
        return {"columns": columns, "rows": rows, "runtime_ms": elapsed_ms, "error": None}
    except sqlite3.Error as e:
        elapsed_ms = int((time.perf_counter() - start) * 1000)
        return {"columns": [], "rows": [], "runtime_ms": elapsed_ms, "error": str(e)}


def destroy_session(session_id: str) -> None:
    """Close and remove a session (for cleanup)."""
    if session_id in _sessions:
        _sessions[session_id].close()
        del _sessions[session_id]
