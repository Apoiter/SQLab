/**
 * ChallengePanel.jsx — Shows the current challenge details and expected columns.
 */

const DIFFICULTY_STYLES = {
  Easy: {
    badge: 'text-green-400 bg-green-400/10 border-green-400/30',
    dot: 'bg-green-400',
    label: 'Easy',
  },
  Medium: {
    badge: 'text-yellow-400 bg-yellow-400/10 border-yellow-400/30',
    dot: 'bg-yellow-400',
    label: 'Medium',
  },
  Hard: {
    badge: 'text-red-400 bg-red-400/10 border-red-400/30',
    dot: 'bg-red-400',
    label: 'Hard',
  },
}

export default function ChallengePanel({ challenge, schema }) {
  if (!challenge) {
    return (
      <div className="p-4">
        <p className="text-text-muted text-xs font-mono text-center py-4">
          Select a challenge from the left panel
        </p>
        {schema && Object.keys(schema).length > 0 && (
          <SchemaViewer schema={schema} />
        )}
      </div>
    )
  }

  const styles = DIFFICULTY_STYLES[challenge.difficulty] || DIFFICULTY_STYLES.Easy

  return (
    <div className="flex flex-col gap-4 p-4">
      {/* Challenge header */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <span className={`text-xs px-2 py-0.5 rounded border font-mono ${styles.badge}`}>
            {styles.label}
          </span>
        </div>
        <h3 className="text-text-primary font-semibold text-sm mb-2">
          {challenge.title}
        </h3>
        <p className="text-text-secondary text-xs leading-relaxed">
          {challenge.description}
        </p>
      </div>

      {/* Expected output */}
      <div>
        <p className="text-text-muted text-xs font-mono uppercase tracking-widest mb-2">
          Expected Columns
        </p>
        <div className="flex flex-wrap gap-1.5">
          {challenge.expectedColumns.map((col) => (
            <span
              key={col}
              className="text-xs font-mono px-2 py-1 bg-bg-tertiary border border-border-default rounded text-accent-blue"
            >
              {col}
            </span>
          ))}
        </div>
      </div>

      {/* Schema */}
      {schema && Object.keys(schema).length > 0 && (
        <SchemaViewer schema={schema} />
      )}
    </div>
  )
}

function SchemaViewer({ schema }) {
  return (
    <div>
      <p className="text-text-muted text-xs font-mono uppercase tracking-widest mb-2">
        Schema
      </p>
      <div className="flex flex-col gap-2">
        {Object.entries(schema).map(([table, columns]) => (
          <div key={table} className="bg-bg-tertiary border border-border-default rounded-md p-2.5">
            <p className="text-accent-blue text-xs font-mono font-semibold mb-1.5">
              {table}
            </p>
            <div className="flex flex-col gap-0.5">
              {columns.map((col) => (
                <span key={col} className="text-text-muted text-xs font-mono">
                  · {col}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
