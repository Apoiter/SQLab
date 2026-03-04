/**
 * App.jsx — SQLab main application layout.
 * Three-panel layout: sidebar | editor+results | challenge+hints+explainer
 */
import { useState, useEffect, useCallback } from 'react'
import { v4 as uuidv4 } from 'uuid'

import DatasetPicker from './components/DatasetPicker'
import Editor from './components/Editor'
import ResultsTable from './components/ResultsTable'
import ChallengePanel from './components/ChallengePanel'
import HintPanel from './components/HintPanel'
import ExplainerPanel from './components/ExplainerPanel'

import { createSession, loadDataset, runQuery, getErrorMessage } from './api'
import { DATASET_INFO } from './data/challenges'

// Tab options for right panel
const RIGHT_TABS = [
  { id: 'challenge', label: 'Challenge' },
  { id: 'hints', label: 'Hints' },
  { id: 'explain', label: 'Explain' },
]

export default function App() {
  // Session
  const [sessionId, setSessionId] = useState(null)
  const [sessionError, setSessionError] = useState(null)

  // Dataset
  const [selectedDataset, setSelectedDataset] = useState(null)
  const [schema, setSchema] = useState({})
  const [isLoadingDataset, setIsLoadingDataset] = useState(false)
  const [datasetError, setDatasetError] = useState(null)

  // Challenge
  const [selectedChallenge, setSelectedChallenge] = useState(null)

  // Editor
  const [query, setQuery] = useState('-- Select a dataset and challenge to begin\n-- Or write your own SQL query here\n\nSELECT "Hello, SQLab!" AS welcome;')
  const [isRunning, setIsRunning] = useState(false)
  const [queryResult, setQueryResult] = useState(null)

  // Right panel tabs
  const [rightTab, setRightTab] = useState('challenge')

  // Initialize session on mount
  useEffect(() => {
    async function init() {
      // Reuse session from sessionStorage if available
      const existing = sessionStorage.getItem('sqlab_session_id')
      if (existing) {
        setSessionId(existing)
        return
      }
      try {
        const id = await createSession()
        setSessionId(id)
        sessionStorage.setItem('sqlab_session_id', id)
      } catch (err) {
        setSessionError('Failed to connect to the backend. Is the server running?')
      }
    }
    init()
  }, [])

  // Load a dataset when selected
  const handleSelectDataset = useCallback(async (key) => {
    if (!sessionId) return
    if (key === selectedDataset) return

    setIsLoadingDataset(true)
    setDatasetError(null)
    setSelectedChallenge(null)
    setQueryResult(null)

    try {
      const data = await loadDataset(sessionId, key)
      setSelectedDataset(key)
      setSchema(data.schema)
      const info = DATASET_INFO[key]
      setQuery(`-- Dataset: ${info.name} loaded!\n-- Tables: ${info.tables.join(', ')}\n\nSELECT * FROM ${info.tables[0]} LIMIT 10;`)
    } catch (err) {
      setDatasetError(getErrorMessage(err))
    } finally {
      setIsLoadingDataset(false)
    }
  }, [sessionId, selectedDataset])

  // Handle challenge selection
  function handleSelectChallenge(challenge) {
    setSelectedChallenge(challenge)
    setRightTab('challenge')
    // Pre-fill editor with a starter comment
    setQuery(`-- Challenge: ${challenge.title}\n-- ${challenge.description}\n\n-- Write your query below:\nSELECT `)
    setQueryResult(null)
  }

  // Run the query
  const handleRunQuery = useCallback(async () => {
    if (!sessionId || !query.trim() || isRunning) return
    setIsRunning(true)
    setQueryResult(null)

    try {
      const result = await runQuery(sessionId, query)
      setQueryResult(result)
    } catch (err) {
      setQueryResult({
        columns: [],
        rows: [],
        runtime_ms: 0,
        error: getErrorMessage(err),
      })
    } finally {
      setIsRunning(false)
    }
  }, [sessionId, query, isRunning])

  return (
    <div className="flex flex-col h-screen bg-bg-primary overflow-hidden">
      {/* Top status bar */}
      <div className="flex items-center justify-between px-4 py-1.5 bg-bg-secondary border-b border-border-default flex-shrink-0">
        <div className="flex items-center gap-3">
          <span className="text-accent-blue font-mono text-sm font-bold">⚡ SQLab</span>
          {selectedDataset && (
            <div className="flex items-center gap-1.5">
              <span className="text-text-muted text-xs font-mono">›</span>
              <span className="text-text-secondary text-xs font-mono">
                {DATASET_INFO[selectedDataset].emoji} {DATASET_INFO[selectedDataset].name}
              </span>
            </div>
          )}
          {isLoadingDataset && (
            <span className="text-accent-yellow text-xs font-mono animate-pulse">Loading dataset...</span>
          )}
          {datasetError && (
            <span className="text-accent-red text-xs font-mono">{datasetError}</span>
          )}
        </div>
        <div className="flex items-center gap-3">
          {sessionId ? (
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-accent-green badge-live" />
              <span className="text-text-muted text-xs font-mono">
                Session: {sessionId.slice(0, 8)}...
              </span>
            </div>
          ) : (
            <span className="text-accent-red text-xs font-mono animate-pulse">
              {sessionError || 'Connecting...'}
            </span>
          )}
        </div>
      </div>

      {/* Main layout */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar — Dataset picker + challenges */}
        <div className="w-52 flex-shrink-0 border-r border-border-default bg-bg-secondary overflow-hidden">
          <DatasetPicker
            selectedDataset={selectedDataset}
            selectedChallenge={selectedChallenge}
            onSelectDataset={handleSelectDataset}
            onSelectChallenge={handleSelectChallenge}
            isLoading={isLoadingDataset}
          />
        </div>

        {/* Center — Editor + Results */}
        <div className="flex-1 flex flex-col overflow-hidden min-w-0">
          {/* Editor — takes 55% height */}
          <div className="flex-shrink-0 border-b border-border-default" style={{ height: '55%' }}>
            <Editor
              value={query}
              onChange={setQuery}
              onRun={handleRunQuery}
              isRunning={isRunning}
            />
          </div>

          {/* Results — takes remaining height */}
          <div className="flex-1 overflow-hidden bg-bg-secondary">
            <div className="flex items-center px-4 py-2 border-b border-border-default">
              <span className="text-text-muted text-xs font-mono uppercase tracking-widest">
                Results
              </span>
            </div>
            <div className="h-[calc(100%-37px)] overflow-hidden">
              <ResultsTable result={queryResult} isLoading={isRunning} />
            </div>
          </div>
        </div>

        {/* Right Panel — Challenge / Hints / Explainer */}
        <div className="w-72 flex-shrink-0 border-l border-border-default bg-bg-secondary flex flex-col overflow-hidden">
          {/* Tab bar */}
          <div className="flex border-b border-border-default flex-shrink-0">
            {RIGHT_TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setRightTab(tab.id)}
                className={`
                  flex-1 py-2.5 text-xs font-mono transition-colors
                  ${rightTab === tab.id
                    ? 'text-accent-blue border-b-2 border-accent-blue bg-bg-tertiary/30'
                    : 'text-text-muted hover:text-text-secondary'
                  }
                `}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab content */}
          <div className="flex-1 overflow-y-auto">
            {rightTab === 'challenge' && (
              <ChallengePanel challenge={selectedChallenge} schema={schema} />
            )}
            {rightTab === 'hints' && (
              <HintPanel challenge={selectedChallenge} />
            )}
            {rightTab === 'explain' && (
              <ExplainerPanel
                query={query}
                sessionId={sessionId}
                dataset={selectedDataset}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
