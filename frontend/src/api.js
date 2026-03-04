/**
 * api.js — Axios calls to the SQLab FastAPI backend.
 */
import axios from 'axios'

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

const client = axios.create({
  baseURL: BASE_URL,
  timeout: 30000, // 30s for AI explain calls
  headers: { 'Content-Type': 'application/json' },
})

// ── Session ──────────────────────────────────────────────────────────────────

export async function createSession() {
  const { data } = await client.post('/api/session/create')
  return data.session_id
}

// ── Dataset ──────────────────────────────────────────────────────────────────

export async function loadDataset(sessionId, dataset) {
  const { data } = await client.post('/api/dataset/load', {
    session_id: sessionId,
    dataset,
  })
  return data // { schema, message }
}

// ── Query ────────────────────────────────────────────────────────────────────

export async function runQuery(sessionId, query) {
  const { data } = await client.post('/api/query/run', {
    session_id: sessionId,
    query,
  })
  return data // { columns, rows, runtime_ms, error }
}

export async function explainQuery(sessionId, query, dataset) {
  const { data } = await client.post('/api/query/explain', {
    session_id: sessionId,
    query,
    dataset,
  })
  return data.explanation
}

// Error helper — extracts a user-friendly message from Axios errors
export function getErrorMessage(err) {
  if (err?.response?.data?.detail) return err.response.data.detail
  if (err?.message) return err.message
  return 'An unexpected error occurred.'
}
