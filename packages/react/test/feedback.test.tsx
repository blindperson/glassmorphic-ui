import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { GlassAlert, GlassProgress } from '../src/index'

describe('Feedback components', () => {
  it('GlassAlert defaults to non-live, supports polite/assertive live regions, and controlled/uncontrolled close', () => {
    const onOpenChange = vi.fn()
    const onAction = vi.fn()
    const { rerender } = render(
      <>
        <GlassAlert title="Heads up" data-testid="alert">Body copy</GlassAlert>
        <GlassAlert live="polite">Polite update</GlassAlert>
        <GlassAlert live="assertive">Urgent update</GlassAlert>
        <GlassAlert title="Closable" closable closeLabel="Dismiss notice" onOpenChange={onOpenChange} action={<button onClick={onAction}>Undo</button>}>
          Message
        </GlassAlert>
      </>,
    )
    expect(screen.getByTestId('alert')).not.toHaveAttribute('role')
    expect(screen.getByRole('status')).toHaveAttribute('aria-live', 'polite')
    expect(screen.getByRole('alert')).toHaveAttribute('aria-live', 'assertive')

    fireEvent.click(screen.getByRole('button', { name: 'Undo' }))
    expect(onAction).toHaveBeenCalledTimes(1)
    fireEvent.click(screen.getByRole('button', { name: 'Dismiss notice' }))
    expect(onOpenChange).toHaveBeenCalledWith(false)
    expect(screen.queryByText('Closable')).not.toBeInTheDocument()

    rerender(<GlassAlert open closable closeLabel="Close controlled" onOpenChange={onOpenChange}>Controlled</GlassAlert>)
    fireEvent.click(screen.getByRole('button', { name: 'Close controlled' }))
    expect(screen.getByText('Controlled')).toBeInTheDocument()
  })

  it('GlassProgress exposes determinate/indeterminate ARIA attributes and normalizes invalid values', () => {
    render(
      <>
        <GlassProgress label="Upload" value={40} min={0} max={80} formatValue={(v) => `${v} MB`} />
        <GlassProgress label="Waiting" valueText="50%" />
        <GlassProgress label="Invalid" value={Infinity} min={NaN} max={-10} />
      </>,
    )
    const upload = screen.getByRole('progressbar', { name: 'Upload' })
    expect(upload).toHaveAttribute('aria-valuenow', '40')
    expect(upload).toHaveAttribute('aria-valuetext', '40 MB')
    expect(upload.parentElement?.style.getPropertyValue('--gm-progress-percent')).toBe('50%')

    const waiting = screen.getByRole('progressbar', { name: 'Waiting' })
    expect(waiting).not.toHaveAttribute('aria-valuenow')
    expect(waiting).not.toHaveAttribute('aria-valuetext')

    const invalid = screen.getByRole('progressbar', { name: 'Invalid' })
    expect(invalid).toHaveAttribute('aria-valuenow', '0')
    expect(invalid.parentElement?.getAttribute('style')).not.toMatch(/NaN|Infinity/)
  })
})
