import { useReducer } from 'react'
import {
  drawingReducer,
  initialState,
  ACTIONS,
  selectCurrentPoints,
} from './drawingReducer'
import Canvas from './components/Canvas'
import Controls from './components/Controls'
import './App.css'

export default function App() {
  const [state, dispatch] = useReducer(drawingReducer, initialState)

  const currentPoints = selectCurrentPoints(state)
  const undoCount = state.history.length - 1
  const redoCount = state.future.length

  function handleCanvasClick({ x, y, id }) {
    dispatch({ type: ACTIONS.ADD_POINT, payload: { x, y, id } })
  }

  function handleUndo() {
    dispatch({ type: ACTIONS.UNDO })
  }

  function handleRedo() {
    dispatch({ type: ACTIONS.REDO })
  }

  return (
    <div className="app">
      <h1 className="app-title">Drawing App with Undo/Redo</h1>
      <p className="app-subtitle">
        Click anywhere on the canvas below to add points. Use the undo/redo buttons to navigate through your drawing history.
      </p>

      <Controls
        undoCount={undoCount}
        redoCount={redoCount}
        onUndo={handleUndo}
        onRedo={handleRedo}
      />

      <Canvas points={currentPoints} onCanvasClick={handleCanvasClick} />

      <div className="stats">
        <p className="stat-line" data-testid="stat-points">Points on canvas: {currentPoints.length}</p>
        <p className="stat-line" data-testid="history-steps">History states: {state.history.length}</p>
        <p className="stat-line" data-testid="redo-available">Future states: {state.future.length}</p>
      </div>
    </div>
  )
}
