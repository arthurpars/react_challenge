export const ACTIONS = {
  ADD_POINT: 'ADD_POINT',
  UNDO: 'UNDO',
  REDO: 'REDO',
}

const COLORS = [
  '#ef4444', '#f97316', '#eab308', '#22c55e',
  '#06b6d4', '#3b82f6', '#8b5cf6', '#ec4899',
]

export const initialState = {
  history: [[]],
  future: [],
}

export function drawingReducer(state, action) {
  const currentPoints = state.history[state.history.length - 1]

  switch (action.type) {
    case ACTIONS.ADD_POINT: {
      const newPoint = {
        id: action.payload.id,
        x: action.payload.x,
        y: action.payload.y,
        color: COLORS[(currentPoints.length) % COLORS.length],
        label: `Point ${currentPoints.length + 1}`,
      }
      return {
        history: [...state.history, [...currentPoints, newPoint]],
        future: [],
      }
    }

    case ACTIONS.UNDO: {
      if (state.history.length <= 1) return state
      const undoneState = currentPoints
      return {
        history: state.history.slice(0, -1),
        future: [...state.future, undoneState],
      }
    }

    case ACTIONS.REDO: {
      if (state.future.length === 0) return state
      const redoState = state.future[state.future.length - 1]
      return {
        history: [...state.history, redoState],
        future: state.future.slice(0, -1),
      }
    }

    default:
      return state
  }
}

export function selectCurrentPoints(state) {
  return state.history[state.history.length - 1]
}

export function selectCanUndo(state) {
  return state.history.length > 1
}

export function selectCanRedo(state) {
  return state.future.length > 0
}
