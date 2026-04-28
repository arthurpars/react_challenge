import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'

beforeEach(() => {
  vi.spyOn(SVGSVGElement.prototype, 'getBoundingClientRect').mockReturnValue(
    { left: 0, top: 0, width: 600, height: 500, right: 600, bottom: 500 }
  )
})

const clickCanvas = () =>
  fireEvent.click(screen.getByTestId('drawing-canvas'), { clientX: 100, clientY: 100 })

describe('App', () => {
  it('initial state: both buttons disabled, 0 points', () => {
    render(<App />)
    expect(screen.getByTestId('undo-button')).toBeDisabled()
    expect(screen.getByTestId('redo-button')).toBeDisabled()
    expect(screen.getByTestId('stat-points')).toHaveTextContent('Points on canvas: 0')
  })

  it('full add → undo → redo flow', async () => {
    const user = userEvent.setup()
    render(<App />)
    clickCanvas()
    expect(screen.getByTestId('stat-points')).toHaveTextContent('Points on canvas: 1')
    expect(screen.getByTestId('undo-button')).not.toBeDisabled()
    await user.click(screen.getByTestId('undo-button'))
    expect(screen.getByTestId('stat-points')).toHaveTextContent('Points on canvas: 0')
    expect(screen.getByTestId('redo-button')).not.toBeDisabled()
    await user.click(screen.getByTestId('redo-button'))
    expect(screen.getByTestId('stat-points')).toHaveTextContent('Points on canvas: 1')
    expect(screen.getByTestId('redo-button')).toBeDisabled()
  })

  it('new point after undo clears redo stack', async () => {
    const user = userEvent.setup()
    render(<App />)
    clickCanvas()
    await user.click(screen.getByTestId('undo-button'))
    clickCanvas()
    expect(screen.getByTestId('redo-button')).toBeDisabled()
  })
})
