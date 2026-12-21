import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { GlassDivider, GlassSpace } from '../src/index'

describe('Layout components', () => {
  it('renders space defaults without changing child semantics', () => {
    render(<GlassSpace data-testid="space"><button>Action</button></GlassSpace>)
    const space = screen.getByTestId('space')
    expect(space).toHaveClass('gm-space-horizontal', 'gm-space-md', 'gm-space-align-center', 'gm-space-wrap')
    expect(space).not.toHaveAttribute('role')
    expect(space).not.toHaveAttribute('tabindex')
    expect(screen.getByRole('button', { name: 'Action' })).toBeInTheDocument()
  })

  it('supports custom vertical space layout and passthrough props', () => {
    render(<GlassSpace direction="vertical" size="lg" align="end" wrap={false} className="custom-space" data-layout="stack" data-testid="stack" />)
    expect(screen.getByTestId('stack')).toHaveClass('gm-space-vertical', 'gm-space-lg', 'gm-space-align-end', 'gm-space-nowrap', 'custom-space')
    expect(screen.getByTestId('stack')).toHaveAttribute('data-layout', 'stack')
  })

  it('renders divider variants with native and separator semantics', () => {
    const { container } = render(
      <>
        <GlassDivider data-testid="plain-divider" />
        <GlassDivider label="Section" labelPosition="start" spacing="lg" data-testid="labelled-divider" />
        <GlassDivider orientation="vertical" data-testid="vertical-divider" />
      </>,
    )
    const plain = screen.getByTestId('plain-divider')
    expect(plain.tagName).toBe('HR')
    expect(plain).toHaveAttribute('aria-orientation', 'horizontal')
    expect(plain).not.toHaveAttribute('tabindex')

    const labelled = screen.getByTestId('labelled-divider')
    expect(labelled).toHaveAttribute('role', 'separator')
    expect(labelled).toHaveClass('gm-divider-with-label', 'gm-divider-label-start', 'gm-divider-spacing-lg')
    expect(labelled).toHaveTextContent('Section')
    expect(labelled).not.toHaveAttribute('tabindex')

    const vertical = screen.getByTestId('vertical-divider')
    expect(vertical).toHaveAttribute('role', 'separator')
    expect(vertical).toHaveAttribute('aria-orientation', 'vertical')
    expect(vertical).not.toHaveAttribute('tabindex')
    expect(container.querySelectorAll('.gm-divider-line')).toHaveLength(2)
  })
})
