import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { GlassAlert, GlassNotification, GlassProgress, GlassResult, GlassSpin } from '../src/index'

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

    render(
      <>
        <GlassProgress type="circle" label="Ring" value={75} />
        <GlassProgress type="dashboard" label="Gauge" value={50} />
        <GlassProgress label="Steps" value={60} steps={5} />
      </>,
    )
    expect(screen.getByRole('progressbar', { name: 'Ring' })).toHaveAttribute('aria-valuenow', '75')
    expect(screen.getByRole('progressbar', { name: 'Gauge' })).toHaveAttribute('aria-valuenow', '50')
    expect(screen.getByRole('progressbar', { name: 'Steps' }).querySelectorAll('.gm-progress-step-active')).toHaveLength(3)
  })

  it('GlassSpin renders standalone status and wraps children with aria-busy overlay', () => {
    const { rerender } = render(<GlassSpin tip="同步中" />)
    expect(screen.getByRole('status', { name: '同步中' })).toBeInTheDocument()

    rerender(
      <GlassSpin spinning tip="刷新数据" data-testid="spin-wrap">
        <div>Panel Content</div>
      </GlassSpin>,
    )
    expect(screen.getByTestId('spin-wrap')).toHaveAttribute('aria-busy', 'true')
    expect(screen.getByText('Panel Content')).toBeInTheDocument()

    rerender(
      <GlassSpin spinning={false} data-testid="spin-wrap">
        <div>Panel Content</div>
      </GlassSpin>,
    )
    expect(screen.getByTestId('spin-wrap')).not.toHaveAttribute('aria-busy')
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })

  it('GlassNotification renders semantic status/alert, timestamp, actions, and dismisses cleanly', () => {
    const onClose = vi.fn()
    render(
      <>
        <GlassNotification
          tone="success"
          title="构建完成"
          timestamp="刚刚"
          description="已生成静态产物"
          actions={<button type="button">查看</button>}
          onClose={onClose}
        />
        <GlassNotification tone="danger" title="构建失败" closable={false} />
      </>,
    )
    expect(screen.getByRole('status')).toHaveTextContent('构建完成')
    expect(screen.getByRole('alert')).toHaveTextContent('构建失败')
    fireEvent.click(screen.getByRole('button', { name: '关闭通知' }))
    expect(onClose).toHaveBeenCalledTimes(1)
    expect(screen.queryByText('构建完成')).not.toBeInTheDocument()
  })

  it('GlassResult renders status heading, subtitle, and extra actions', () => {
    render(
      <GlassResult
        status="404"
        title="页面未找到"
        subTitle="路径可能已变更"
        extra={<button type="button">返回首页</button>}
      />,
    )
    expect(screen.getByRole('heading', { name: '页面未找到' })).toBeInTheDocument()
    expect(screen.getByText('路径可能已变更')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: '返回首页' })).toBeInTheDocument()
  })

  it('GlassAlert supports banner mode, description prop, and showIcon=false', () => {
    render(
      <GlassAlert
        banner
        showIcon={false}
        title="维护公告"
        description="周六凌晨升级"
        data-testid="banner-alert"
      />,
    )
    const el = screen.getByTestId('banner-alert')
    expect(el).toHaveClass('gm-alert-banner')
    expect(el.querySelector('.gm-alert-icon')).toBeNull()
    expect(screen.getByText('周六凌晨升级')).toBeInTheDocument()
  })
})
