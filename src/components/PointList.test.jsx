import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import PointList from './PointList'

describe('PointList', () => {
  it('shows empty message when no points, renders items when populated', () => {
    const points = [
      { id: 1, x: 50, y: 80, color: '#ef4444', label: 'Point 1' },
      { id: 2, x: 120, y: 200, color: '#3b82f6', label: 'Point 2' },
    ]
    const { rerender } = render(<PointList points={[]} />)
    expect(screen.getByTestId('point-list-empty')).toBeInTheDocument()
    rerender(<PointList points={points} />)
    expect(screen.queryByTestId('point-list-empty')).not.toBeInTheDocument()
    expect(screen.getAllByRole('listitem')).toHaveLength(2)
    expect(screen.getByText('Point 1')).toBeInTheDocument()
  })
})
