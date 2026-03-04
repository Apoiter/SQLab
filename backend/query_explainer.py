"""
query_explainer.py — Uses Claude API to explain SQL queries in plain English.
"""

import os
import anthropic
from db_manager import get_schema

_client: anthropic.AsyncAnthropic | None = None


def _get_client() -> anthropic.AsyncAnthropic:
    global _client
    if _client is None:
        api_key = os.getenv("ANTHROPIC_API_KEY")
        if not api_key:
            raise ValueError("ANTHROPIC_API_KEY environment variable is not set.")
        _client = anthropic.AsyncAnthropic(api_key=api_key)
    return _client


async def explain_query(session_id: str, query: str, dataset: str) -> str:
    """
    Call Claude to explain a SQL query against the given dataset's schema.
    Returns a plain-English step-by-step explanation.
    """
    # Get the live schema for this session to give Claude context
    schema = get_schema(session_id)
    schema_description = "\n".join(
        f"  {table}({', '.join(columns)})" for table, columns in schema.items()
    )

    prompt = f"""You are a SQL tutor helping learners understand SQL queries.

Dataset: {dataset.upper()}
Schema:
{schema_description}

SQL Query:
```sql
{query}
```

Explain this query in plain English, step by step. Be clear and educational. 
Structure your response with:
1. **What this query does** (1-2 sentences summary)
2. **Step-by-step breakdown** (walk through each clause: SELECT, FROM, WHERE, GROUP BY, ORDER BY, etc.)
3. **What the result looks like** (describe the output columns and rows)

Keep it concise but thorough. Use simple language suitable for SQL learners."""

    client = _get_client()
    message = await client.messages.create(
        model="claude-sonnet-4-20250514",
        max_tokens=1000,
        messages=[{"role": "user", "content": prompt}],
    )

    return message.content[0].text
