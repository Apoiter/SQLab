/**
 * Editor.jsx — Monaco SQL editor with run button and keyboard shortcut.
 */
import { useRef } from 'react'
import MonacoEditor from '@monaco-editor/react'

const MONACO_OPTIONS = {
  fontSize: 14,
  fontFamily: '"JetBrains Mono", "Fira Code", Consolas, monospace',
  fontLigatures: true,
  lineHeight: 22,
  minimap: { enabled: false },
  scrollBeyondLastLine: false,
  wordWrap: 'on',
  padding: { top: 16, bottom: 16 },
  renderLineHighlight: 'gutter',
  cursorBlinking: 'smooth',
  smoothScrolling: true,
  contextmenu: false,
  overviewRulerBorder: false,
  hideCursorInOverviewRuler: true,
  renderWhitespace: 'none',
  lineNumbers: 'on',
  glyphMargin: false,
  folding: false,
  lineDecorationsWidth: 8,
  lineNumbersMinChars: 3,
}

const EDITOR_THEME = {
  base: 'vs-dark',
  inherit: true,
  rules: [
    { token: 'keyword', foreground: '79c0ff', fontStyle: 'bold' },
    { token: 'string', foreground: 'a5d6ff' },
    { token: 'number', foreground: 'f2cc60' },
    { token: 'comment', foreground: '8b949e', fontStyle: 'italic' },
    { token: 'operator', foreground: 'ff7b72' },
    { token: 'identifier', foreground: 'e6edf3' },
  ],
  colors: {
    'editor.background': '#161b22',
    'editor.foreground': '#e6edf3',
    'editor.lineHighlightBackground': '#21262d',
    'editor.selectionBackground': '#264f78',
    'editorLineNumber.foreground': '#484f58',
    'editorLineNumber.activeForeground': '#8b949e',
    'editorCursor.foreground': '#58a6ff',
    'editor.findMatchBackground': '#3fb95066',
    'editorGutter.background': '#161b22',
    'editorWidget.background': '#21262d',
    'editorSuggestWidget.background': '#21262d',
    'editorSuggestWidget.border': '#30363d',
  },
}

export default function Editor({ value, onChange, onRun, isRunning }) {
  const editorRef = useRef(null)

  function handleEditorMount(editor, monaco) {
    editorRef.current = editor

    // Register custom theme
    monaco.editor.defineTheme('sqlab-dark', EDITOR_THEME)
    monaco.editor.setTheme('sqlab-dark')

    // Ctrl+Enter / Cmd+Enter to run
    editor.addCommand(
      monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter,
      () => onRun()
    )

    // Focus
    editor.focus()
  }

  function handleClear() {
    onChange('')
    editorRef.current?.focus()
  }

  return (
    <div className="flex flex-col h-full">
      {/* Toolbar */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-border-default bg-bg-secondary">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500/60" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
            <div className="w-3 h-3 rounded-full bg-green-500/60" />
          </div>
          <span className="text-text-muted text-xs font-mono ml-2">query.sql</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-text-muted text-xs font-mono hidden sm:inline">
            Ctrl+Enter to run
          </span>
          <button
            onClick={handleClear}
            className="px-3 py-1.5 text-xs font-mono text-text-secondary hover:text-text-primary border border-border-default hover:border-text-muted rounded transition-colors"
          >
            Clear
          </button>
          <button
            onClick={onRun}
            disabled={isRunning || !value.trim()}
            className={`
              px-4 py-1.5 text-xs font-mono font-semibold rounded transition-all
              flex items-center gap-2
              ${isRunning || !value.trim()
                ? 'bg-accent-blue/30 text-accent-blue/50 cursor-not-allowed'
                : 'bg-accent-blue text-bg-primary hover:bg-accent-blue/90 active:scale-95'
              }
            `}
          >
            {isRunning ? (
              <>
                <svg className="animate-spin w-3 h-3" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Running...
              </>
            ) : (
              <>
                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M3 2l10 6-10 6V2z" />
                </svg>
                Run Query
              </>
            )}
          </button>
        </div>
      </div>

      {/* Monaco Editor */}
      <div className="flex-1 overflow-hidden">
        <MonacoEditor
          height="100%"
          language="sql"
          value={value}
          onChange={(val) => onChange(val || '')}
          onMount={handleEditorMount}
          options={MONACO_OPTIONS}
          theme="sqlab-dark"
        />
      </div>
    </div>
  )
}
