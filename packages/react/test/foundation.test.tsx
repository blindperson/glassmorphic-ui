import { fireEvent, render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it, vi } from 'vitest'
import {
  GlassAvatar,
  GlassButton,
  GlassButtonGroup,
  GlassCard,
  GlassCheckbox,
  GlassFloatButton,
  GlassInput,
  GlassProvider,
  GlassRadio,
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

  it('GlassProvider propagates global accent, size, radius, disabled and supports Ant Design compound .Group APIs', () => {
    render(
      <GlassProvider theme="dark" accent="#c084fc" size="sm" radius="rounded" disabled>
        <GlassButton>Global Btn</GlassButton>
        <GlassInput label="Global Input" />
        <GlassRadio.Group label="R" options={[{ value: 'a', label: 'A' }]} />
        <GlassCheckbox.Group label="C" options={[{ value: 'b', label: 'B' }]} />
        <GlassAvatar.Group max={1}>
          <GlassAvatar name="Alice" />
          <GlassAvatar name="Bob" />
        </GlassAvatar.Group>
        <GlassFloatButton.Group label="Tools">
          <GlassFloatButton icon="↑" label="Top" />
        </GlassFloatButton.Group>
      </GlassProvider>,
    )
    const btn = screen.getByRole('button', { name: 'Global Btn' })
    expect(btn).toHaveClass('gm-button-sm')
    expect(btn).toBeDisabled()
    expect(screen.getByLabelText('Global Input')).toBeDisabled()
    const provider = btn.closest('.gm-provider') as HTMLElement
    expect(provider.style.getPropertyValue('--gm-accent-override')).toBe('#c084fc')
    expect(provider.style.getPropertyValue('--gm-radius-lg')).toBe('22px')
    expect(screen.getByText('+1')).toBeInTheDocument()
  })

  it('supports extended GlassButton (shape/block/href/Group), GlassInput (allowClear/showCount/Password/Search), and structured GlassCard', () => {
    const onSearch = vi.fn()
    render(
      <>
        <GlassButton shape="round" block href="https://example.com" target="_blank">Docs Link</GlassButton>
        <GlassButtonGroup>
          <GlassButton>Left</GlassButton>
          <GlassButton>Right</GlassButton>
        </GlassButtonGroup>
        <GlassInput label="Alias" defaultValue="abc" allowClear showCount maxLength={10} status="warning" />
        <GlassInput.Password label="Secret" defaultValue="pass123" />
        <GlassInput.Search label="Find" defaultValue="glass" onSearch={onSearch} />
        <GlassCard title="Node" extra={<span>OK</span>} loading>Hidden body</GlassCard>
      </>,
    )
    const link = screen.getByRole('link', { name: 'Docs Link' })
    expect(link).toHaveAttribute('rel', 'noopener noreferrer')
    expect(link).toHaveClass('gm-button-shape-round', 'gm-button-block')

    expect(screen.getByText('3 / 10')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: '清空 Alias' }))
    expect(screen.getByText('0 / 10')).toBeInTheDocument()

    const pwd = screen.getByLabelText('Secret')
    expect(pwd).toHaveAttribute('type', 'password')
    fireEvent.click(screen.getByRole('button', { name: '显示密码' }))
    expect(pwd).toHaveAttribute('type', 'text')

    fireEvent.click(screen.getByRole('button', { name: '执行搜索' }))
    expect(onSearch).toHaveBeenCalledWith('glass')

    expect(screen.getByText('Node')).toBeInTheDocument()
    expect(screen.getByRole('status')).toBeInTheDocument()
  })

  it('GlassTag supports checkable toggle button semantics, icon, and borderless style', () => {
    const onCheckedChange = vi.fn()
    render(
      <GlassTag checkable defaultChecked={false} onCheckedChange={onCheckedChange} icon="✦" bordered={false}>
        Filter Chip
      </GlassTag>,
    )
    const chip = screen.getByRole('button', { name: 'Filter Chip' })
    expect(chip).toHaveAttribute('aria-pressed', 'false')
    expect(chip).toHaveClass('gm-tag-borderless')
    fireEvent.click(chip)
    expect(chip).toHaveAttribute('aria-pressed', 'true')
    expect(onCheckedChange).toHaveBeenCalledWith(true)
  })

  it('GlassText supports copyable feedback, ellipsis, and inline decorators', () => {
    const onCopy = vi.fn()
    render(
      <>
        <GlassText copyable={{ text: 'npm i @glassmorphic-ui/react', onCopy }} code>install cmd</GlassText>
        <GlassText ellipsis={{ rows: 2 }} data-testid="clamp-text">Long copy</GlassText>
      </>,
    )
    fireEvent.click(screen.getByRole('button', { name: '复制文本' }))
    expect(screen.getByTestId('clamp-text')).toHaveClass('gm-text-ellipsis-multi')
    expect(screen.getByText('install cmd').tagName).toBe('CODE')
  })
})
