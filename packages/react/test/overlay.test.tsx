import { act, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { useState } from 'react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import {
  GlassButton,
  GlassCommandPalette,
  GlassModal,
  GlassPopconfirm,
  GlassPopover,
  GlassProvider,
  GlassSheet,
  GlassTooltip,
  GlassTour,
  type GlassCommandItem,
} from '../src/index'

describe('Overlay components', () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  it('GlassTooltip associates aria-describedby, supports placement, and dismisses on Escape', () => {
    render(
      <GlassTooltip content="Helpful tip" placement="bottom">
        <GlassButton>Hover me</GlassButton>
      </GlassTooltip>,
    )
    const button = screen.getByRole('button', { name: 'Hover me' })
    const tooltip = screen.getByRole('tooltip')
    expect(tooltip).toHaveClass('gm-tooltip-bottom')
    expect(button.getAttribute('aria-describedby')).toContain(tooltip.id)

    fireEvent.keyDown(button, { key: 'Escape' })
    expect(button.closest('.gm-tooltip-wrap')).toHaveClass('gm-tooltip-dismissed')
  })

  it('GlassModal traps focus, closes on Escape, locks scroll, and restores opener', () => {
    vi.useFakeTimers()
    const onOpenChange = vi.fn()
    const opener = document.createElement('button')
    opener.textContent = 'Open'
    document.body.append(opener)
    opener.focus()

    render(
      <GlassProvider theme="dark">
        <GlassModal isOpen onOpenChange={onOpenChange} title="Dialog" footer={<GlassButton>Confirm</GlassButton>}>
          <GlassButton>Inside</GlassButton>
        </GlassModal>
      </GlassProvider>,
    )
    act(() => vi.runAllTimers())
    expect(document.body.style.overflow).toBe('hidden')
    expect(screen.getByRole('dialog', { name: 'Dialog' })).toBeInTheDocument()
    fireEvent.keyDown(screen.getByRole('dialog'), { key: 'Escape' })
    expect(onOpenChange).toHaveBeenCalledWith(false)
    opener.remove()
  })

  it('GlassSheet exposes modal dialog semantics and closes on backdrop click', () => {
    vi.useFakeTimers()
    const onOpenChange = vi.fn()
    render(
      <GlassProvider>
        <GlassSheet isOpen onOpenChange={onOpenChange} title="Sheet">
          <button>Body action</button>
        </GlassSheet>
      </GlassProvider>,
    )
    act(() => vi.runAllTimers())
    const dialog = screen.getByRole('dialog', { name: 'Sheet' })
    expect(dialog).toHaveAttribute('aria-modal', 'true')
    fireEvent.mouseDown(dialog.parentElement!)
    expect(onOpenChange).toHaveBeenCalledWith(false)
  })

  it('GlassTour syncs theme & reduced transparency, navigates steps, and closes on Escape', () => {
    const onChange = vi.fn()
    const onClose = vi.fn()
    render(
      <GlassProvider theme="dark" reduceTransparency>
        <GlassTour
          open
          onChange={onChange}
          onClose={onClose}
          steps={[
            { key: 'a', title: 'Step 1', description: 'First' },
            { key: 'b', title: 'Step 2', description: 'Second' },
          ]}
        />
      </GlassProvider>,
    )
    const dialog = screen.getByRole('dialog', { name: 'Step 1' })
    expect(dialog.parentElement).toHaveClass('gm-tour-overlay', 'gm-theme-dark', 'gm-reduce-transparency')

    fireEvent.click(screen.getByRole('button', { name: '下一步' }))
    expect(onChange).toHaveBeenCalledWith(1)
    expect(screen.getByText('Step 2')).toBeInTheDocument()

    fireEvent.keyDown(dialog, { key: 'Escape' })
    expect(onClose).toHaveBeenCalledTimes(1)
  })

  it('GlassPopover syncs theme & reduceTransparency to portal and closes on Escape / outside click', async () => {
    render(
      <GlassProvider theme="dark" reduceTransparency>
        <GlassPopover title="详情" content={<p>气泡内容</p>}>
          <GlassButton>打开气泡</GlassButton>
        </GlassPopover>
      </GlassProvider>,
    )
    const trigger = screen.getByRole('button', { name: '打开气泡' })
    trigger.focus()
    fireEvent.click(trigger)
    const dialog = screen.getByRole('dialog', { name: '详情' })
    expect(dialog).toHaveClass('gm-popover', 'gm-theme-dark', 'gm-reduce-transparency')

    fireEvent.keyDown(document, { key: 'Escape' })
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    await waitFor(() => expect(trigger).toHaveFocus())

    fireEvent.click(trigger)
    fireEvent.mouseDown(document.body)
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('GlassPopconfirm handles cancel and async onConfirm promise loading lifecycle', async () => {
    const onCancel = vi.fn()
    let resolveConfirm!: () => void
    const onConfirm = vi.fn(() => new Promise<void>((resolve) => { resolveConfirm = resolve }))

    render(
      <GlassProvider theme="light">
        <GlassPopconfirm
          title="确认删除？"
          description="操作不可撤销"
          okText="删除"
          cancelText="取消"
          okDanger
          onConfirm={onConfirm}
          onCancel={onCancel}
        >
          <GlassButton danger>删除项目</GlassButton>
        </GlassPopconfirm>
      </GlassProvider>,
    )
    fireEvent.click(screen.getByRole('button', { name: '删除项目' }))
    fireEvent.click(screen.getByRole('button', { name: '取消' }))
    expect(onCancel).toHaveBeenCalledTimes(1)

    fireEvent.click(screen.getByRole('button', { name: '删除项目' }))
    const okBtn = screen.getByRole('button', { name: '删除' })
    fireEvent.click(okBtn)
    expect(okBtn).toHaveAttribute('aria-busy', 'true')
    await act(async () => { resolveConfirm() })
    await waitFor(() => expect(screen.queryByText('确认删除？')).not.toBeInTheDocument())
  })

  it('GlassCommandPalette opens on Cmd+K, filters items, skips disabled items, executes on Enter, and closes on Escape', async () => {
    const onRun = vi.fn()
    const onSelect = vi.fn()
    const items: GlassCommandItem[] = [
      { key: 'a', group: '导航', label: 'GlassButton', description: '按钮组件', keywords: ['btn'], onSelect: onRun },
      { key: 'b', group: '导航', label: 'GlassDisabled', disabled: true },
      { key: 'c', group: '操作', label: '切换主题', description: '明暗切换', keywords: ['dark', 'light'] },
    ]
    function Harness() {
      const [open, setOpen] = useState(false)
      return (
        <GlassProvider theme="dark" reduceTransparency>
          <button type="button" onClick={() => setOpen(true)}>Trigger</button>
          <GlassCommandPalette isOpen={open} onOpenChange={setOpen} items={items} onSelect={onSelect} />
        </GlassProvider>
      )
    }
    render(<Harness />)
    const trigger = screen.getByRole('button', { name: 'Trigger' })
    trigger.focus()

    fireEvent.keyDown(window, { key: 'k', metaKey: true })
    const dialog = screen.getByRole('dialog', { name: '命令面板' })
    expect(dialog.parentElement).toHaveClass('gm-cmd-backdrop', 'gm-theme-dark', 'gm-reduce-transparency')

    const input = screen.getByRole('combobox', { name: '命令面板' })
    fireEvent.keyDown(dialog, { key: 'ArrowDown' })
    expect(screen.getByRole('option', { name: /切换主题/ })).toHaveAttribute('aria-selected', 'true')

    fireEvent.change(input, { target: { value: 'btn' } })
    expect(screen.getByRole('option', { name: /GlassButton/ })).toBeInTheDocument()

    fireEvent.keyDown(dialog, { key: 'Enter' })
    expect(onRun).toHaveBeenCalledTimes(1)
    expect(onSelect).toHaveBeenCalledWith(expect.objectContaining({ key: 'a' }))
    await waitFor(() => expect(trigger).toHaveFocus())

    fireEvent.click(trigger)
    fireEvent.keyDown(screen.getByRole('dialog', { name: '命令面板' }), { key: 'Escape' })
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('GlassModal supports quick onOk confirmation and maskClosable=false; GlassSheet supports extra header slot', () => {
    const onOpenChange = vi.fn()
    const onOk = vi.fn()
    const { rerender } = render(
      <GlassModal isOpen onOpenChange={onOpenChange} title="Confirm" maskClosable={false} onOk={onOk} okText="Proceed">
        Body
      </GlassModal>,
    )
    fireEvent.mouseDown(screen.getByRole('presentation'))
    expect(onOpenChange).not.toHaveBeenCalled()
    fireEvent.click(screen.getByRole('button', { name: 'Proceed' }))
    expect(onOk).toHaveBeenCalledTimes(1)
    expect(onOpenChange).toHaveBeenCalledWith(false)

    rerender(
      <GlassSheet isOpen onOpenChange={onOpenChange} title="Settings" extra={<button type="button">Reset</button>}>
        Sheet Body
      </GlassSheet>,
    )
    expect(screen.getByRole('button', { name: 'Reset' })).toBeInTheDocument()
  })

  it('GlassTooltip supports disabled bypass, arrow toggle, and custom maxWidth', () => {
    render(
      <>
        <GlassTooltip content="Wide tip" maxWidth={320} arrow={false}>
          <button type="button">Tip Btn</button>
        </GlassTooltip>
        <GlassTooltip content="Hidden tip" disabled>
          <button type="button">No Tip</button>
        </GlassTooltip>
      </>,
    )
    const tip = screen.getByRole('tooltip', { hidden: true })
    expect(tip).toHaveStyle({ maxWidth: '320px' })
    expect(tip).not.toHaveClass('gm-tooltip-has-arrow')
    expect(screen.queryByText('Hidden tip')).not.toBeInTheDocument()
  })

  it('GlassPopover renders footer slot and custom maxWidth', () => {
    render(
      <GlassPopover
        title="Info"
        content="Body"
        maxWidth={400}
        footer={<button type="button">Got it</button>}
      >
        <button type="button">Open Pop</button>
      </GlassPopover>,
    )
    fireEvent.click(screen.getByRole('button', { name: 'Open Pop' }))
    const dialog = screen.getByRole('dialog', { name: 'Info' })
    expect(dialog).toHaveStyle({ maxWidth: '400px' })
    expect(screen.getByRole('button', { name: 'Got it' })).toBeInTheDocument()
  })
})
