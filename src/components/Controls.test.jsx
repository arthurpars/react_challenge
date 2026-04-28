import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Controls from './Controls'

describe('Controls', () => {
  it('shows counts, disables at 0, enables above 0, fires handlers', async () => {
    const user = userEvent.setup()
    const onUndo = vi.fn()
    const onRedo = vi.fn()
    render(<Controls undoCount={2} redoCount={0} onUndo={onUndo} onRedo={onRedo} />)
    expect(screen.getByTestId('undo-button')).toHaveTextContent('Undo (2)')
    expect(screen.getByTestId('redo-button')).toHaveTextContent('Redo (0)')
    expect(screen.getByTestId('undo-button')).not.toBeDisabled()
    expect(screen.getByTestId('redo-button')).toBeDisabled()
    await user.click(screen.getByTestId('undo-button'))
    expect(onUndo).toHaveBeenCalledTimes(1)
    expect(onRedo).not.toHaveBeenCalled()
  })
})
