import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'
import {
  GlassButton,
  GlassCard,
  GlassInput,
  GlassProvider,
  GlassTag,
  GlassText,
  useGlass,
} from '../src/index'

function ContextReader() {
  const { theme, reduceTransparency } = useGlass()
  return <span data-testid="glass-ctx">{theme}:{String(reduceTransparency)}</span>
}

describe('Foundation primitives', () => {
  it('propagates theme and reduced transparency through GlassProvider and useGlass', () => {
    render(
      <GlassProvider theme="dark" reduceTransparency>
        <ContextReader />
      </GlassProvider>,
    )
    const reader = screen.getByTestId('glass-ctx')
    expect(reader).toHaveTextContent('dark:true')
    const provider = reader.parentElement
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

  it('supports forwardRef on core primitives and edgeHighlight toggle on GlassCard', () => {
    const cardRef = createRef<HTMLDivElement>()
    const buttonRef = createRef<HTMLButtonElement>()
    const inputRef = createRef<HTMLInputElement>()
    render(
      <GlassProvider theme="light">
        <GlassCard ref={cardRef} edgeHighlight={false} data-testid="card">
          <GlassButton ref={buttonRef} danger>Delete</GlassButton>
          <GlassInput ref={inputRef} label="Name" />
        </GlassCard>
      </GlassProvider>,
    )
    expect(cardRef.current).toBe(screen.getByTestId('card'))
    expect(cardRef.current).toHaveClass('gm-card-no-edge')
    expect(buttonRef.current).toBe(screen.getByRole('button', { name: 'Delete' }))
    expect(buttonRef.current).toHaveClass('gm-button-danger')
    expect(inputRef.current).toBe(screen.getByLabelText('Name'))
  })
})
