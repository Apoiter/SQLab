/**
 * ExplainerPanel.jsx — AI-powered SQL query explainer using Claude.
 * Shows a plain-English breakdown of the current query.
 */
import { useState } from 'react'
import { explainQuery, getErrorMessage } from '../api'

// Simple markdown-to-HTML renderer (no external deps)
function renderMarkdown(text) {
  return text
    // Bold
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    // Headers
    .replace(/^### (.*$)/gm, '<h4 class="text-text-primary font-semibold text-sm mt-3 mb-1">$1</h4>')
    .replace(/^## (.*$)/gm, '<h3 class="text-text-primary font-semibold text-sm mt-3 mb-1">$1</h3>')
    // Numbered lists
    .replace(/^\d+\. (.*$)/gm, '<li>$1</li>')
    // Code blocks
    .replace(/```sql\n?([\s\S]*?)```/g, '<pre><code>$1</code></pre>')
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    // Wrap li in ol
    .replace(/(<li>.*<\/li>\n?)+/g, (match) => `<ol>${match}</ol>`)
    // Paragraphs (double newlines)
    .replace(/\n\n/g, '</p><p class="text-text-secondary text-xs leading-relaxed mb-2">')
    // Single newlines
    .replace(/\n/g, '<br />')
}

export default function ExplainerPanel({ query, sessionId, dataset }) {
  const [explanation, setExplanation] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  async function handleExplain() {
    if (!query.trim()) return
    setIsLoading(true)
    setError(null)
    setExplanation(null)

    try {
      const result = await explainQuery(sessionId, query, dataset)
      setExplanation(result)
    } catch (err) {
      setError(getErrorMessage(err))
    } finally {
      setIsLoading(false)
    }
  }

  const isDisabled = !query.trim() || !sessionId || !dataset || isLoading

  return (
    <div className="p-4 flex flex-col gap-3">
      <p className="text-text-muted text-xs font-mono uppercase tracking-widest">
        AI Explainer
      </p>

      {/* Explain button */}
      <button
        onClick={handleExplain}
        disabled={isDisabled}
        className={`
          w-full py-2.5 px-4 rounded-md text-xs font-mono font-semibold transition-all
          flex items-center justify-center gap-2
          ${isDisabled
            ? 'bg-accent-purple/20 text-accent-purple/40 cursor-not-allowed'
            : 'bg-accent-purple/20 text-accent-purple border border-accent-purple/30 hover:bg-accent-purple/30 active:scale-95'
          }
        `}
      >
        {isLoading ? (
          <>
            <svg className="animate-spin w-3 h-3" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            Explaining with Claude...
          </>
        ) : (
          <>
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
            Explain my query
          </>
        )}
      </button>

      {/* Helper text */}
      {!query.trim() && (
        <p className="text-text-muted text-xs font-mono text-center opacity-60">
          Write a query first to explain it
        </p>
      )}

      {/* Error */}
      {error && (
        <div className="bg-red-500/5 border border-accent-red/30 rounded-md p-3 fade-in">
          <p className="text-accent-red text-xs font-mono">{error}</p>
        </div>
      )}

      {/* Explanation output */}
      {explanation && (
        <div className="fade-in">
          <div className="border border-accent-purple/20 rounded-md overflow-hidden">
            <div className="flex items-center gap-2 px-3 py-2 bg-accent-purple/5 border-b border-accent-purple/20">
              <div className="w-1.5 h-1.5 rounded-full bg-accent-purple badge-live" />
              <span className="text-accent-purple text-xs font-mono">Claude's explanation</span>
            </div>
            <div
              className="p-3 explainer-content text-text-secondary text-xs leading-relaxed overflow-y-auto max-h-80"
              dangerouslySetInnerHTML={{
                __html: `<p class="text-text-secondary text-xs leading-relaxed mb-2">${renderMarkdown(explanation)}</p>`,
              }}
            />
          </div>
        </div>
      )}
    </div>
  )
}
