import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import { useEffect, useRef, type ReactNode } from 'react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import {
  GlassProvider,
  GlassToastProvider,
  useGlassToast,
  type GlassToastApi,
  type GlassToastProviderProps,
} from '../packages/react/src/index'

let api: GlassToastApi

function CaptureApi({ onCapture }: { onCapture?: (value: GlassToastApi) => void }) {
  const value = useGlassToast()
  useEffect(() => {
    api = value
    onCapture?.(value)
  }, [value, onCapture])
  return null
}

function Setup({
  children,
  theme = 'light',
  reduceTransparency = false,
  ...providerProps
}: Omit<GlassToastProviderProps, 'children'> & {
  children?: ReactNode
  theme?: 'light' | 'dark'
  reduceTransparency?: boolean
}) {
  return (
    <GlassProvider theme={theme} reduceTransparency={reduceTransparency}>
      <GlassToastProvider {...providerProps}>
        {children}
        <CaptureApi />
      </GlassToastProvider>
    </GlassProvider>
  )
}

function show(input: Parameters<GlassToastApi['show']>[0]) {
  let id = ''
  act(() => { id = api.show(input) })
  return id
}

function HookOutsideProvider() {
  useGlassToast()
  return null
}

describe('GlassToastProvider', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    vi.setSystemTime(0)
  })

  afterEach(() => {
    cleanup()
    vi.useRealTimers()
    vi.restoreAllMocks()
  })

  it('throws a stable error outside its provider', () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => {})
    expect(() => render(<HookOutsideProvider />)).toThrow('useGlassToast must be used within GlassToastProvider')
    error.mockRestore()
  })

  it('keeps the API stable, supports custom ids, and does not duplicate an open id', () => {
    const captured: GlassToastApi[] = []
    const { rerender } = render(<GlassProvider><GlassToastProvider><CaptureApi onCapture={(value) => captured.push(value)} /></GlassToastProvider></GlassProvider>)
    const firstApi = api
    show({ id: 'stable', title: 'First', duration: null })
    expect(screen.getByText('First')).toBeInTheDocument()
    expect(show({ id: 'stable', title: 'Replacement', tone: 'success', duration: null })).toBe('stable')
    expect(screen.queryByText('First')).not.toBeInTheDocument()
    expect(screen.getAllByText('Replacement')).toHaveLength(1)
    expect(document.querySelector('[data-toast-id="stable"]')).toHaveClass('gm-toast-success')
    rerender(<GlassProvider><GlassToastProvider><CaptureApi onCapture={(value) => captured.push(value)} /></GlassToastProvider></GlassProvider>)
    expect(api).toBe(firstApi)
    expect(new Set(captured).size).toBe(1)
  })

  it('portals theme and transparency while the viewport itself is not live', () => {
    render(<Setup theme="dark" reduceTransparency placement="bottom-center" viewportLabel="消息中心" />)
    show({ title: 'Portal toast', duration: null })
    const portal = document.querySelector('.gm-toast-portal')
    const viewport = screen.getByRole('region', { name: '消息中心' })
    expect(portal).toHaveClass('gm-theme-dark', 'gm-reduce-transparency')
    expect(portal).toHaveAttribute('data-gm-theme', 'dark')
    expect(portal).toHaveAttribute('data-gm-reduce-transparency', 'true')
    expect(viewport).toHaveClass('gm-toast-viewport-bottom-center')
    expect(viewport).not.toHaveAttribute('aria-live')
    expect(viewport).not.toHaveAttribute('tabindex')
  })

  it('uses per-item polite and assertive semantics independently from tone', () => {
    render(<Setup />)
    show({ id: 'danger', title: 'Danger but polite', tone: 'danger', duration: null })
    show({ id: 'urgent', title: 'Urgent', priority: 'assertive', duration: null })
    expect(screen.getByRole('status')).toHaveTextContent('Danger but polite')
    expect(screen.getByRole('status')).toHaveAttribute('aria-live', 'polite')
    expect(screen.getByRole('alert')).toHaveTextContent('Urgent')
    expect(screen.getByRole('alert')).toHaveAttribute('aria-live', 'assertive')
  })

  it('keeps closing items in maxVisible slots and promotes queued items FIFO after 150ms', () => {
    render(<Setup maxVisible={2} />)
    show({ id: 'one', title: 'One', duration: null })
    show({ id: 'two', title: 'Two', duration: null })
    show({ id: 'three', title: 'Three', duration: null })
    expect(screen.getByText('One')).toBeInTheDocument()
    expect(screen.getByText('Two')).toBeInTheDocument()
    expect(screen.queryByText('Three')).not.toBeInTheDocument()
    act(() => api.dismiss('one'))
    expect(document.querySelector('[data-toast-id="one"]')).toHaveClass('gm-toast-closing')
    expect(screen.queryByText('Three')).not.toBeInTheDocument()
    act(() => vi.advanceTimersByTime(149))
    expect(screen.queryByText('Three')).not.toBeInTheDocument()
    act(() => vi.advanceTimersByTime(1))
    expect(screen.getByText('Three')).toBeInTheDocument()
  })

  it('does not count queued lifetime toward auto-dismiss', () => {
    render(<Setup maxVisible={1} />)
    show({ id: 'blocker', title: 'Blocker', duration: null })
    show({ id: 'queued', title: 'Queued', duration: 100 })
    act(() => vi.advanceTimersByTime(1000))
    act(() => api.dismiss('blocker'))
    act(() => vi.advanceTimersByTime(150))
    expect(screen.getByText('Queued')).toBeInTheDocument()
    act(() => vi.advanceTimersByTime(99))
    expect(document.querySelector('[data-toast-id="queued"]')).toHaveClass('gm-toast-open')
    act(() => vi.advanceTimersByTime(1))
    expect(document.querySelector('[data-toast-id="queued"]')).toHaveClass('gm-toast-closing')
  })

  it('dismisses queued items immediately and calls each close callback only once', () => {
    render(<Setup maxVisible={1} />)
    const firstClosed = vi.fn()
    const queuedClosed = vi.fn()
    show({ id: 'first', title: 'First', duration: null, onOpenChange: firstClosed })
    show({ id: 'queued', title: 'Queued', duration: null, onOpenChange: queuedClosed })
    act(() => api.dismiss('queued'))
    expect(queuedClosed).toHaveBeenCalledTimes(1)
    expect(document.querySelector('[data-toast-id="queued"]')).toBeNull()
    act(() => api.dismiss('queued'))
    expect(queuedClosed).toHaveBeenCalledTimes(1)
    act(() => api.dismissAll())
    act(() => api.dismissAll())
    expect(firstClosed).toHaveBeenCalledTimes(1)
    expect(document.querySelector('[data-toast-id="first"]')).toHaveClass('gm-toast-closing')
    act(() => vi.advanceTimersByTime(150))
    expect(document.querySelector('[data-toast-id="first"]')).toBeNull()
  })

  it('revives a closing duplicate in its slot with a fresh duration', () => {
    const closed = vi.fn()
    render(<Setup />)
    show({ id: 'revive', title: 'Old', duration: null, onOpenChange: closed })
    act(() => api.dismiss('revive'))
    expect(closed).toHaveBeenCalledTimes(1)
    show({ id: 'revive', title: 'New', tone: 'warning', duration: 100, onOpenChange: closed })
    expect(document.querySelectorAll('[data-toast-id="revive"]')).toHaveLength(1)
    expect(document.querySelector('[data-toast-id="revive"]')).toHaveClass('gm-toast-open', 'gm-toast-warning')
    act(() => vi.advanceTimersByTime(99))
    expect(screen.getByText('New')).toBeInTheDocument()
    act(() => vi.advanceTimersByTime(1))
    expect(closed).toHaveBeenCalledTimes(2)
  })

  it('normalizes default, permanent, invalid, and negative durations', () => {
    render(<Setup duration={80} maxVisible={5} />)
    show({ id: 'default', title: 'Default' })
    show({ id: 'null', title: 'Null', duration: null })
    show({ id: 'zero', title: 'Zero', duration: 0 })
    show({ id: 'invalid', title: 'Invalid', duration: Number.NaN })
    show({ id: 'negative', title: 'Negative', duration: -1 })
    act(() => vi.advanceTimersByTime(80))
    for (const id of ['default', 'invalid', 'negative']) expect(document.querySelector(`[data-toast-id="${id}"]`)).toHaveClass('gm-toast-closing')
    for (const id of ['null', 'zero']) expect(document.querySelector(`[data-toast-id="${id}"]`)).toHaveClass('gm-toast-open')
  })

  it('preserves exact remaining time across overlapping pointer and focus pauses', () => {
    render(<Setup />)
    show({ id: 'paused', title: 'Paused', action: <button>Action</button>, duration: 100 })
    const toast = document.querySelector('[data-toast-id="paused"]')!
    const action = screen.getByRole('button', { name: 'Action' })
    act(() => vi.advanceTimersByTime(40))
    fireEvent.pointerEnter(toast)
    action.focus()
    fireEvent.focus(action)
    act(() => vi.advanceTimersByTime(200))
    fireEvent.pointerLeave(toast)
    act(() => vi.advanceTimersByTime(200))
    expect(toast).toHaveClass('gm-toast-open')
    fireEvent.blur(action, { relatedTarget: document.body })
    act(() => vi.advanceTimersByTime(59))
    expect(toast).toHaveClass('gm-toast-open')
    act(() => vi.advanceTimersByTime(1))
    expect(toast).toHaveClass('gm-toast-closing')
  })

  it('pauses visible and newly promoted timers while the document is hidden', () => {
    let hidden = false
    vi.spyOn(document, 'hidden', 'get').mockImplementation(() => hidden)
    render(<Setup maxVisible={1} />)
    show({ id: 'visible', title: 'Visible', duration: 100 })
    act(() => vi.advanceTimersByTime(40))
    hidden = true
    act(() => document.dispatchEvent(new Event('visibilitychange')))
    act(() => vi.advanceTimersByTime(200))
    expect(document.querySelector('[data-toast-id="visible"]')).toHaveClass('gm-toast-open')
    act(() => api.dismiss('visible'))
    show({ id: 'queued-hidden', title: 'Queued hidden', duration: 50 })
    act(() => vi.advanceTimersByTime(150))
    expect(screen.getByText('Queued hidden')).toBeInTheDocument()
    act(() => vi.advanceTimersByTime(100))
    expect(document.querySelector('[data-toast-id="queued-hidden"]')).toHaveClass('gm-toast-open')
    hidden = false
    act(() => document.dispatchEvent(new Event('visibilitychange')))
    act(() => vi.advanceTimersByTime(50))
    expect(document.querySelector('[data-toast-id="queued-hidden"]')).toHaveClass('gm-toast-closing')
  })

  it('does not reset time for ordinary updates but resets for an own duration patch', () => {
    render(<Setup duration={120} />)
    show({ id: 'update', title: 'Before', duration: 100 })
    act(() => vi.advanceTimersByTime(60))
    act(() => api.update('update', { title: 'After', tone: undefined }))
    expect(document.querySelector('[data-toast-id="update"]')).toHaveClass('gm-toast-info')
    act(() => vi.advanceTimersByTime(39))
    expect(document.querySelector('[data-toast-id="update"]')).toHaveClass('gm-toast-open')
    act(() => api.update('update', { duration: undefined }))
    act(() => vi.advanceTimersByTime(119))
    expect(document.querySelector('[data-toast-id="update"]')).toHaveClass('gm-toast-open')
    act(() => vi.advanceTimersByTime(1))
    expect(document.querySelector('[data-toast-id="update"]')).toHaveClass('gm-toast-closing')
  })

  it('focused Escape closes only the current toast and restores its opener', () => {
    render(<Setup />)
    const opener = document.createElement('button')
    opener.textContent = 'Open notification'
    document.body.append(opener)
    opener.focus()
    show({ id: 'focused', title: 'Focused', action: <button>Toast action</button>, duration: null })
    show({ id: 'other', title: 'Other', duration: null })
    const action = screen.getByRole('button', { name: 'Toast action' })
    action.focus()
    fireEvent.keyDown(action, { key: 'Escape' })
    expect(document.querySelector('[data-toast-id="focused"]')).toHaveClass('gm-toast-closing')
    expect(document.querySelector('[data-toast-id="other"]')).toHaveClass('gm-toast-open')
    expect(opener).toHaveFocus()
    opener.remove()
  })

  it('timeout does not move focus outside the toast and unmount clears pending timers', () => {
    const external = document.createElement('button')
    document.body.append(external)
    external.focus()
    const { unmount } = render(<Setup />)
    show({ id: 'timeout', title: 'Timeout', duration: 50 })
    act(() => vi.advanceTimersByTime(50))
    expect(external).toHaveFocus()
    show({ id: 'pending', title: 'Pending', duration: 1000 })
    unmount()
    expect(vi.getTimerCount()).toBe(0)
    external.remove()
  })

  it('promotes on dynamic max increases and does not force-close on decreases', () => {
    const { rerender } = render(<Setup maxVisible={1} />)
    show({ id: 'one', title: 'One', duration: null })
    show({ id: 'two', title: 'Two', duration: null })
    expect(screen.queryByText('Two')).not.toBeInTheDocument()
    rerender(<Setup maxVisible={2} />)
    expect(screen.getByText('Two')).toBeInTheDocument()
    rerender(<Setup maxVisible={1} />)
    expect(document.querySelector('[data-toast-id="one"]')).toHaveClass('gm-toast-open')
    expect(document.querySelector('[data-toast-id="two"]')).toHaveClass('gm-toast-open')
  })
})
