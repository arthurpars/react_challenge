export default function Controls({ undoCount, redoCount, onUndo, onRedo }) {
  const canUndo = undoCount > 0
  const canRedo = redoCount > 0

  return (
    <div className="controls">
      <button
        className={`btn${canUndo ? ' btn-active' : ''}`}
        onClick={onUndo}
        disabled={!canUndo}
        aria-label={`Undo, ${undoCount} steps available`}
        data-testid="undo-button"
      >
        Undo ({undoCount})
      </button>
      <button
        className={`btn${canRedo ? ' btn-active' : ''}`}
        onClick={onRedo}
        disabled={!canRedo}
        aria-label={`Redo, ${redoCount} steps available`}
        data-testid="redo-button"
      >
        Redo ({redoCount})
      </button>
    </div>
  )
}
