/**
 * DatasetPicker.jsx — Left sidebar dataset and challenge selector.
 */
import { DATASET_INFO, CHALLENGES } from '../data/challenges'

const DIFFICULTY_COLORS = {
  Easy: 'text-green-400 bg-green-400/10 border-green-400/20',
  Medium: 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20',
  Hard: 'text-red-400 bg-red-400/10 border-red-400/20',
}

export default function DatasetPicker({
  selectedDataset,
  selectedChallenge,
  onSelectDataset,
  onSelectChallenge,
  isLoading,
}) {
  const challenges = selectedDataset ? CHALLENGES[selectedDataset] : []

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Header */}
      <div className="px-4 py-3 border-b border-border-default">
        <div className="flex items-center gap-2">
          <span className="text-accent-blue text-xs font-mono font-semibold tracking-widest uppercase">
            SQLab
          </span>
          <span className="text-text-muted text-xs font-mono">v1.0</span>
        </div>
      </div>

      {/* Dataset Section */}
      <div className="px-3 py-3 border-b border-border-default">
        <p className="text-text-muted text-xs font-mono uppercase tracking-widest mb-2 px-1">
          Dataset
        </p>
        <div className="flex flex-col gap-1">
          {Object.entries(DATASET_INFO).map(([key, info]) => (
            <button
              key={key}
              onClick={() => !isLoading && onSelectDataset(key)}
              disabled={isLoading}
              className={`
                w-full text-left px-3 py-2.5 rounded-md transition-all duration-150
                flex items-center gap-2.5 group
                ${selectedDataset === key
                  ? 'bg-bg-tertiary border border-border-default'
                  : 'hover:bg-bg-tertiary/50 border border-transparent'
                }
                ${isLoading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
              `}
            >
              <span className="text-lg">{info.emoji}</span>
              <div className="min-w-0">
                <p className={`text-sm font-medium truncate ${
                  selectedDataset === key ? 'text-text-primary' : 'text-text-secondary group-hover:text-text-primary'
                }`}>
                  {info.name}
                </p>
                <p className="text-xs text-text-muted font-mono mt-0.5">
                  {info.tables.length} tables
                </p>
              </div>
              {selectedDataset === key && (
                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-accent-blue flex-shrink-0" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Challenges Section */}
      <div className="flex-1 overflow-y-auto px-3 py-3">
        {selectedDataset ? (
          <>
            <p className="text-text-muted text-xs font-mono uppercase tracking-widest mb-2 px-1">
              Challenges
            </p>
            <div className="flex flex-col gap-1">
              {challenges.map((challenge) => (
                <button
                  key={challenge.id}
                  onClick={() => onSelectChallenge(challenge)}
                  className={`
                    w-full text-left px-3 py-2.5 rounded-md transition-all duration-150
                    border group
                    ${selectedChallenge?.id === challenge.id
                      ? 'bg-bg-tertiary border-border-default'
                      : 'border-transparent hover:bg-bg-tertiary/40 hover:border-border-default/50'
                    }
                  `}
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className={`text-sm font-medium leading-tight ${
                      selectedChallenge?.id === challenge.id ? 'text-text-primary' : 'text-text-secondary group-hover:text-text-primary'
                    }`}>
                      {challenge.title}
                    </p>
                    <span className={`text-xs px-1.5 py-0.5 rounded border font-mono flex-shrink-0 ${DIFFICULTY_COLORS[challenge.difficulty]}`}>
                      {challenge.difficulty}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </>
        ) : (
          <div className="text-center py-8">
            <p className="text-text-muted text-xs font-mono">Select a dataset to begin</p>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="px-4 py-2 border-t border-border-default">
        <p className="text-text-muted text-xs font-mono text-center">
          SELECT only · Sandboxed
        </p>
      </div>
    </div>
  )
}
