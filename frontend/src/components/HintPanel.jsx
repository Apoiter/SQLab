/**
 * HintPanel.jsx — Progressive hint reveal system (3 hints per challenge).
 */
import { useState, useEffect } from 'react'

export default function HintPanel({ challenge }) {
  const [revealedCount, setRevealedCount] = useState(0)

  // Reset when challenge changes
  useEffect(() => {
    setRevealedCount(0)
  }, [challenge?.id])

  if (!challenge) {
    return (
      <div className="p-4">
        <p className="text-text-muted text-xs font-mono text-center py-4">
          Select a challenge to see hints
        </p>
      </div>
    )
  }

  const hints = challenge.hints || []
  const canRevealMore = revealedCount < hints.length

  return (
    <div className="p-4 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <p className="text-text-muted text-xs font-mono uppercase tracking-widest">
          Hints
        </p>
        <span className="text-text-muted text-xs font-mono">
          {revealedCount}/{hints.length} used
        </span>
      </div>

      {/* Revealed hints */}
      <div className="flex flex-col gap-2">
        {hints.slice(0, revealedCount).map((hint, idx) => (
          <div
            key={idx}
            className="fade-in bg-bg-tertiary border border-border-default rounded-md p-3"
          >
            <div className="flex items-center gap-2 mb-1.5">
              <span className="w-4 h-4 rounded-full bg-accent-blue/20 text-accent-blue text-xs font-mono font-bold flex items-center justify-center flex-shrink-0">
                {idx + 1}
              </span>
              <span className="text-text-muted text-xs font-mono">
                {idx === 0 ? 'Concept' : idx === 1 ? 'Structure' : 'Near Solution'}
              </span>
            </div>
            <p className="text-text-secondary text-xs leading-relaxed font-mono whitespace-pre-wrap">
              {hint}
            </p>
          </div>
        ))}
      </div>

      {/* Reveal button */}
      {canRevealMore ? (
        <button
          onClick={() => setRevealedCount((c) => c + 1)}
          className="w-full py-2.5 px-4 border border-border-default rounded-md text-xs font-mono text-text-secondary hover:text-text-primary hover:border-text-muted transition-colors text-center"
        >
          {revealedCount === 0
            ? '💡 Show first hint'
            : revealedCount === 1
            ? '💡 Show structural hint'
            : '💡 Show near-solution hint'}
        </button>
      ) : (
        <div className="text-center py-2">
          <p className="text-text-muted text-xs font-mono">All hints revealed</p>
          <p className="text-text-muted text-xs font-mono mt-1 opacity-60">
            Try adapting the solution to understand why it works
          </p>
        </div>
      )}

      {/* Warning about hints */}
      {revealedCount === 0 && (
        <p className="text-text-muted text-xs font-mono text-center opacity-60">
          Try solving it first — hints reduce the learning!
        </p>
      )}
    </div>
  )
}
