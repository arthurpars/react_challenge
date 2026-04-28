import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import Canvas from './Canvas'

describe('Canvas', () => {
  it('shows hint when empty, renders circles with correct color when populated', () => {
    const point = { id: 1, x: 50, y: 80, color: '#ef4444', label: 'Point 1' }
    const { rerender, container } = render(<Canvas points={[]} onCanvasClick={vi.fn()} />)
    expect(screen.getByTestId('canvas-hint')).toBeInTheDocument()
    rerender(<Canvas points={[point]} onCanvasClick={vi.fn()} />)
    expect(screen.queryByTestId('canvas-hint')).not.toBeInTheDocument()
    expect(container.querySelector('circle').getAttribute('fill')).toBe(point.color)
  })

  it('calls onCanvasClick with correct coordinates', () => {
    vi.spyOn(SVGSVGElement.prototype, 'getBoundingClientRect').mockReturnValue(
      { left: 10, top: 20, width: 500, height: 400, right: 510, bottom: 420 }
    )
    const onCanvasClick = vi.fn()
    render(<Canvas points={[]} onCanvasClick={onCanvasClick} />)
    fireEvent.click(screen.getByTestId('drawing-canvas'), { clientX: 110, clientY: 220 })
    expect(onCanvasClick).toHaveBeenCalledWith(expect.objectContaining({ x: 100, y: 200 }))
  })
})
