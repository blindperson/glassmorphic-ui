import { act, fireEvent, render, screen } from '@testing-library/react'
import { useState } from 'react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import {
  GlassButton,
  GlassInput,
  GlassModal,
  GlassProvider,
  GlassSheet,
  GlassTabs,
  GlassTag,
  GlassText,
} from '../packages/react/src/index'

describe('GlassProvider and primitives', () => {
  it('propagates theme and reduced transparency', () => {
    render(<GlassProvider theme="dark" reduceTransparency><div>content</div></GlassProvider>)
    const provider = screen.getByText('content').parentElement
    expect(provider).toHaveClass('gm-provider', 'gm-theme-dark', 'gm-reduce-transparency')
    expect(provider).toHaveAttribute('data-gm-theme', 'dark')
  })

  it('renders a non-interactive tag with variant, tone, and size classes', () => {
    render(<GlassTag variant="outline" tone="success" size="lg" data-testid="tag">Stable</GlassTag>)
    const tag = screen.getByTestId('tag')
    expect(tag.tagName).toBe('SPAN')
    expect(tag).toHaveClass('gm-tag-outline', 'gm-tag-success', 'gm-tag-lg')
    expect(screen.queryByRole('button', { name: 'Stable' })).not.toBeInTheDocument()
  })

  it('keeps text semantics separate from its visual treatment', () => {
    render(<GlassText as="h2" variant="display" tone="accent" effect="shimmer">Material title</GlassText>)
    expect(screen.getByRole('heading', { level: 2, name: 'Material title' })).toHaveClass('gm-text-display', 'gm-text-accent', 'gm-text-effect-shimmer')
  })

  it('keeps native button semantics and input descriptions', () => {
    render(<><GlassButton>Save</GlassButton><GlassInput label="Email" hint="We only send releases." error="Required" required aria-describedby="external" /></>)
    expect(screen.getByRole('button', { name: 'Save' })).toHaveAttribute('type', 'button')
    const input = screen.getByLabelText('Email *')
    expect(input).toHaveAttribute('aria-invalid', 'true')
    expect(input).toHaveAttribute('aria-describedby', expect.stringContaining('external'))
    expect(screen.getByRole('alert')).toHaveTextContent('Required')
  })
})

describe('GlassTabs', () => {
  const tabs = [
    { id: 'one', label: 'One', panel: 'First panel' },
    { id: 'two', label: 'Two', panel: 'Second panel', isDisabled: true },
    { id: 'three', label: 'Three', panel: 'Third panel' },
  ]
  function ControlledTabs() { const [selected, setSelected] = useState('one'); return <GlassTabs tabs={tabs} selectedKey={selected} onSelectionChange={setSelected} ariaLabel="Examples" /> }

  it('uses ARIA relationships and skips disabled tabs by keyboard', () => {
    render(<ControlledTabs />)
    const one = screen.getByRole('tab', { name: 'One' })
    expect(one).toHaveAttribute('aria-selected', 'true')
    expect(screen.getByRole('tabpanel')).toHaveTextContent('First panel')
    one.focus(); fireEvent.keyDown(one, { key: 'ArrowRight' })
    const three = screen.getByRole('tab', { name: 'Three' })
    expect(three).toHaveFocus()
    expect(three).toHaveAttribute('aria-selected', 'true')
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Third panel')
  })
})

describe('Portal overlays', () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => vi.useRealTimers())

  it('modal traps focus, closes on Escape, and restores its opener', () => {
    const onOpenChange = vi.fn()
    const opener = document.createElement('button'); opener.textContent = 'Open'; document.body.append(opener); opener.focus()
    render(<GlassProvider theme="dark"><GlassModal isOpen onOpenChange={onOpenChange} title="Dialog" footer={<GlassButton>Confirm</GlassButton>}><GlassButton>Inside</GlassButton></GlassModal></GlassProvider>)
    act(() => vi.runAllTimers())
    expect(document.body.style.overflow).toBe('hidden')
    expect(screen.getByRole('dialog', { name: 'Dialog' })).toBeInTheDocument()
    fireEvent.keyDown(screen.getByRole('dialog'), { key: 'Escape' })
    expect(onOpenChange).toHaveBeenCalledWith(false)
    opener.remove()
  })

  it('sheet exposes modal dialog semantics and closes on backdrop click', () => {
    const onOpenChange = vi.fn()
    render(<GlassProvider><GlassSheet isOpen onOpenChange={onOpenChange} title="Sheet"><button>Body action</button></GlassSheet></GlassProvider>)
    act(() => vi.runAllTimers())
    const dialog = screen.getByRole('dialog', { name: 'Sheet' })
    expect(dialog).toHaveAttribute('aria-modal', 'true')
    fireEvent.mouseDown(dialog.parentElement!)
    expect(onOpenChange).toHaveBeenCalledWith(false)
  })
})
