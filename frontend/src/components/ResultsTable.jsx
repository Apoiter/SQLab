/**
 * ResultsTable.jsx — Renders SQL query results as a clean table.
 * Handles empty state, errors, and loading.
 */

export default function ResultsTable({ result, isLoading }) {
  // Loading state
  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full text-text-muted">
        <div className="flex items-center gap-3">
          <svg className="animate-spin w-4 h-4 text-accent-blue" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
          <span className="font-mono text-sm">Executing query...</span>
        </div>
      </div>
    )
  }

  // No result yet
  if (!result) {
    return (
      <div className="flex flex-col items-center justify-center h-full gap-3 text-text-muted">
        <svg className="w-10 h-10 opacity-20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
            d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" />
        </svg>
        <div className="text-center">
          <p className="font-mono text-sm">No results yet</p>
          <p className="text-xs mt-1">Write a query and hit Run</p>
        </div>
      </div>
    )
  }

  // Error state
  if (result.error) {
    return (
      <div className="p-4 h-full overflow-auto fade-in">
        <div className="flex items-start gap-3 bg-red-500/5 border border-accent-red/30 rounded-lg p-4">
          <svg className="w-5 h-5 text-accent-red flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <div>
            <p className="text-accent-red text-sm font-semibold mb-1">Query Error</p>
            <p className="text-red-300/80 text-sm font-mono whitespace-pre-wrap">{result.error}</p>
          </div>
        </div>
      </div>
    )
  }

  // Empty results
  if (result.columns.length === 0 || result.rows.length === 0) {
    return (
      <div className="p-4 h-full fade-in">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-2 h-2 rounded-full bg-accent-green" />
          <span className="text-text-secondary text-xs font-mono">
            Query executed in {result.runtime_ms}ms · 0 rows returned
          </span>
        </div>
        <div className="flex flex-col items-center justify-center py-8 text-text-muted">
          <p className="font-mono text-sm">No rows matched your query</p>
        </div>
      </div>
    )
  }

  // Results table
  return (
    <div className="flex flex-col h-full overflow-hidden fade-in">
      {/* Stats bar */}
      <div className="flex items-center gap-4 px-4 py-2 border-b border-border-default flex-shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-accent-green" />
          <span className="text-text-secondary text-xs font-mono">
            {result.rows.length} row{result.rows.length !== 1 ? 's' : ''}
          </span>
        </div>
        <span className="text-text-muted text-xs font-mono">
          {result.columns.length} column{result.columns.length !== 1 ? 's' : ''}
        </span>
        <span className="text-text-muted text-xs font-mono ml-auto">
          {result.runtime_ms}ms
        </span>
      </div>

      {/* Table */}
      <div className="flex-1 overflow-auto">
        <table className="w-full text-sm border-collapse">
          <thead className="sticky top-0 z-10">
            <tr>
              {result.columns.map((col) => (
                <th
                  key={col}
                  className="px-4 py-2.5 text-left font-mono text-xs text-accent-blue bg-bg-tertiary border-b border-border-default whitespace-nowrap"
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {result.rows.map((row, rowIdx) => (
              <tr
                key={rowIdx}
                className={`border-b border-border-default/40 transition-colors hover:bg-bg-tertiary/40 ${
                  rowIdx % 2 === 0 ? '' : 'bg-bg-secondary/30'
                }`}
              >
                {row.map((cell, cellIdx) => (
                  <td
                    key={cellIdx}
                    className="px-4 py-2.5 font-mono text-xs text-text-secondary whitespace-nowrap max-w-xs overflow-hidden text-ellipsis"
                    title={String(cell ?? 'NULL')}
                  >
                    {cell === null ? (
                      <span className="text-text-muted italic">NULL</span>
                    ) : (
                      String(cell)
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
