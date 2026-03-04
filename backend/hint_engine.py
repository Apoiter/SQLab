"""
hint_engine.py — Serves progressive hints for challenges.
Hints are stored in the frontend challenges.js file;
this module is a thin backend stub if server-side hint logic is needed.
"""

from typing import Optional


def get_hint(dataset: str, challenge_id: str, hint_level: int) -> Optional[str]:
    """
    Return a hint for a given challenge at the specified hint level (1-3).
    Returns None if not found.
    
    NOTE: Hints are primarily stored in frontend/src/data/challenges.js.
    This function can be extended for dynamic/AI-generated hints.
    """
    # Placeholder — hints are served from the frontend's challenges.js
    return None
