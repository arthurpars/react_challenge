import { describe, it, expect } from 'vitest'
import { drawingReducer, initialState, ACTIONS, selectCurrentPoints, selectCanUndo, selectCanRedo } from './drawingReducer'

const addPoint = (state, id = 1) =>
  drawingReducer(state, { type: ACTIONS.ADD_POINT, payload: { id, x: 10, y: 20 } })

describe('drawingReducer', () => {
  it('ADD_POINT appends snapshot and clears future', () => {
    let state = addPoint(initialState)
    state = drawingReducer(state, { type: ACTIONS.UNDO })
    state = addPoint(state, 2)
    expect(selectCurrentPoints(state)).toHaveLength(1)
    expect(state.future).toHaveLength(0)
  })

  it('UNDO / REDO move snapshots between stacks', () => {
    let state = addPoint(initialState)
    state = drawingReducer(state, { type: ACTIONS.UNDO })
    expect(selectCurrentPoints(state)).toHaveLength(0)
    expect(state.future).toHaveLength(1)
    state = drawingReducer(state, { type: ACTIONS.REDO })
    expect(selectCurrentPoints(state)).toHaveLength(1)
    expect(state.future).toHaveLength(0)
  })

  it('UNDO and REDO are no-ops when stacks are empty', () => {
    expect(drawingReducer(initialState, { type: ACTIONS.UNDO })).toBe(initialState)
    expect(drawingReducer(initialState, { type: ACTIONS.REDO })).toBe(initialState)
  })

  it('selectors reflect canUndo / canRedo correctly', () => {
    expect(selectCanUndo(initialState)).toBe(false)
    expect(selectCanRedo(initialState)).toBe(false)
    let state = addPoint(initialState)
    expect(selectCanUndo(state)).toBe(true)
    state = drawingReducer(state, { type: ACTIONS.UNDO })
    expect(selectCanRedo(state)).toBe(true)
  })

  it('unknown action returns same state reference', () => {
    expect(drawingReducer(initialState, { type: 'UNKNOWN' })).toBe(initialState)
  })
})
