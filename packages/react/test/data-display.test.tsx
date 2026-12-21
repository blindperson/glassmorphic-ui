import { fireEvent, render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it, vi } from 'vitest'
import {
  GlassAvatar,
  GlassAvatarGroup,
  GlassBadge,
  GlassCollapse,
  GlassEmpty,
  GlassList,
  GlassProvider,
  GlassQRCode,
  GlassSkeleton,
  GlassTable,
  GlassWatermark,
} from '../src/index'

describe('Data display components', () => {
  it('GlassAvatar falls back to initials on image error and GlassAvatarGroup collapses overflow with max', () => {
    const ref = createRef<HTMLSpanElement>()
    render(
      <>
        <GlassAvatar ref={ref} src="https://invalid.example/404.png" name="Alice Lin" status="online" />
        <GlassAvatarGroup max={2}>
          <GlassAvatar name="A" />
          <GlassAvatar name="B" />
          <GlassAvatar name="C" />
          <GlassAvatar name="D" />
        </GlassAvatarGroup>
      </>,
    )
    expect(ref.current).not.toBeNull()
    fireEvent.error(screen.getByRole('img', { name: 'Alice Lin' }))
    expect(screen.getByText('AL')).toBeInTheDocument()
    expect(screen.getByLabelText('在线')).toBeInTheDocument()
    expect(screen.getByLabelText('还有 2 位成员')).toBeInTheDocument()
    expect(screen.getByText('+2')).toBeInTheDocument()
  })

  it('GlassBadge formats counts, normalizes invalid numbers, and preserves child interactivity', () => {
    const onClick = vi.fn()
    render(
      <>
        <GlassBadge content={99} data-testid="ninety-nine" />
        <GlassBadge content={100} max={99} data-testid="overflow" />
        <GlassBadge content={0} data-testid="hidden-zero" />
        <GlassBadge content={0} showZero data-testid="shown-zero" />
        <GlassBadge content={NaN} data-testid="nan-hidden" />
        <GlassBadge content={3} label="3 unread messages" data-testid="labelled"><button onClick={onClick}>Inbox</button></GlassBadge>
        <GlassBadge dot data-testid="unlabelled-dot">Status</GlassBadge>
      </>,
    )
    expect(screen.getByTestId('ninety-nine')).toHaveTextContent('99')
    expect(screen.getByTestId('overflow')).toHaveTextContent('99+')
    expect(screen.getByTestId('hidden-zero').querySelector('.gm-badge')).toBeNull()
    expect(screen.getByTestId('shown-zero')).toHaveTextContent('0')
    expect(screen.getByTestId('nan-hidden').querySelector('.gm-badge')).toBeNull()

    fireEvent.click(screen.getByRole('button', { name: 'Inbox' }))
    expect(onClick).toHaveBeenCalledTimes(1)
    expect(screen.getByTestId('labelled').querySelector('.gm-badge')).toHaveAttribute('aria-hidden', 'true')
    expect(screen.getByTestId('labelled').querySelector('.gm-sr-only')).toHaveTextContent('3 unread messages')
    expect(screen.getByTestId('unlabelled-dot').querySelector('.gm-badge')).toHaveAttribute('aria-hidden', 'true')
  })

  it('GlassCollapse supports accordion mode, ARIA region bindings, and keyboard navigation skipping disabled panels', () => {
    const onChange = vi.fn()
    const ref = createRef<HTMLDivElement>()
    render(
      <GlassCollapse
        ref={ref}
        accordion
        defaultActiveKeys={['1']}
        onChange={onChange}
        items={[
          { key: '1', header: '面板一', content: '内容一' },
          { key: '2', header: '禁用面板', content: '禁用内容', disabled: true },
          { key: '3', header: '面板三', content: '内容三' },
        ]}
      />,
    )
    expect(ref.current).not.toBeNull()
    const btn1 = screen.getByRole('button', { name: '面板一' })
    const btn3 = screen.getByRole('button', { name: '面板三' })
    expect(btn1).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByRole('button', { name: '禁用面板' })).toBeDisabled()

    btn1.focus()
    fireEvent.keyDown(btn1, { key: 'ArrowDown' })
    expect(btn3).toHaveFocus()

    fireEvent.click(btn3)
    expect(onChange).toHaveBeenLastCalledWith(['3'])
    expect(btn3).toHaveAttribute('aria-expanded', 'true')
    expect(btn1).toHaveAttribute('aria-expanded', 'false')
  })

  it('GlassEmpty handles neutral/error defaults, null titles, and actions', () => {
    const onAction = vi.fn()
    render(
      <>
        <GlassEmpty data-testid="default-empty" />
        <GlassEmpty tone="error" title={null} data-testid="null-error" />
        <GlassEmpty title="加载失败" description="请检查网络" action={<button onClick={onAction}>重试</button>} variant="contained" tone="error" data-testid="error-empty" />
      </>,
    )
    expect(screen.getByTestId('default-empty')).toHaveTextContent('暂无数据')
    expect(screen.getByTestId('null-error').querySelector('.gm-empty-title')).toBeNull()
    fireEvent.click(screen.getByRole('button', { name: '重试' }))
    expect(onAction).toHaveBeenCalledTimes(1)
  })

  it('GlassList renders native button for clickable item without bubbling sibling action clicks', () => {
    const onRow = vi.fn()
    const onAction = vi.fn()
    render(
      <GlassList
        bordered
        data-testid="list"
        items={[
          {
            key: '1',
            title: 'Row Title',
            description: 'Row Desc',
            avatar: <span>A</span>,
            onClick: onRow,
            actions: [<button key="act" type="button" onClick={onAction}>Action</button>],
          },
        ]}
      />,
    )
    expect(screen.getByTestId('list').tagName).toBe('UL')
    fireEvent.click(screen.getByRole('button', { name: 'Action' }))
    expect(onAction).toHaveBeenCalledTimes(1)
    expect(onRow).not.toHaveBeenCalled()

    const rowBtn = screen.getByText('Row Title').closest('button')
    expect(rowBtn).not.toBeNull()
    fireEvent.click(rowBtn!)
    expect(onRow).toHaveBeenCalledTimes(1)
  })

  it('GlassQRCode generates genuine ISO/IEC 18004 QR matrices scaling with payload and EC level', () => {
    const { rerender } = render(<GlassQRCode value="hi" level="L" data-testid="qr-real" />)
    const shortQr = screen.getByTestId('qr-real')
    expect(shortQr.tagName).toBe('svg')
    expect(shortQr).toHaveAttribute('role', 'img')
    expect(shortQr.querySelectorAll('rect').length).toBeGreaterThan(0)
    expect(Number(shortQr.getAttribute('data-qr-size'))).toBe(21)

    rerender(<GlassQRCode value="https://glassmorphic-ui.example.com/docs/components/qrcode?ref=test" level="H" data-testid="qr-real" />)
    expect(Number(screen.getByTestId('qr-real').getAttribute('data-qr-size'))).toBeGreaterThan(21)
  })

  it('GlassSkeleton enforces one loading live region, clamps lines, and reveals children when loaded', () => {
    const { rerender } = render(<GlassSkeleton lines={3} label="   " role="alert" aria-live="assertive" data-testid="sk">Loaded</GlassSkeleton>)
    const sk = screen.getByTestId('sk')
    expect(sk).toHaveAttribute('aria-busy', 'true')
    expect(sk).toHaveAttribute('role', 'status')
    expect(sk.querySelector('.gm-sr-only')).toHaveTextContent('加载中')
    expect(sk.querySelectorAll('.gm-skeleton-line')).toHaveLength(3)

    rerender(<GlassSkeleton loading={false} role="region" data-testid="sk"><button>Ready</button></GlassSkeleton>)
    expect(screen.getByRole('button', { name: 'Ready' })).toBeInTheDocument()
    expect(screen.getByTestId('sk')).not.toHaveAttribute('aria-busy')
    expect(screen.getByTestId('sk')).toHaveAttribute('role', 'region')
  })

  it('GlassTable supports uncontrolled pagination, server-side pagination, ellipsis, sorting, and row selection', () => {
    type Row = { id: string; name: string }
    const rows: Row[] = Array.from({ length: 10 }, (_, i) => ({ id: String(i + 1), name: `Row ${String(i + 1).padStart(2, '0')}` }))
    const onSelect = vi.fn()
    const { rerender } = render(
      <GlassTable
        columns={[{ key: 'name', title: 'Name', dataIndex: 'name', sorter: (a, b) => a.name.localeCompare(b.name) }]}
        dataSource={rows}
        rowKey="id"
        pagination={{ pageSize: 4 }}
        rowSelection={{ selectedRowKeys: [], onChange: onSelect }}
      />,
    )
    expect(screen.getByText('Row 01')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: '下一页' }))
    expect(screen.getByText('Row 05')).toBeInTheDocument()

    const sortBtn = screen.getByRole('button', { name: /Name/ })
    fireEvent.click(sortBtn)
    expect(sortBtn.closest('th')).toHaveAttribute('aria-sort', 'ascending')
    fireEvent.click(sortBtn)
    expect(sortBtn.closest('th')).toHaveAttribute('aria-sort', 'descending')

    fireEvent.click(screen.getByLabelText('选择当前页所有行'))
    expect(onSelect).toHaveBeenCalledTimes(1)

    rerender(
      <GlassTable
        columns={[{ key: 'name', title: 'Name', dataIndex: 'name' }]}
        dataSource={[{ id: '11', name: 'Server Row 11' }, { id: '12', name: 'Server Row 12' }]}
        rowKey="id"
        pagination={{ current: 5, pageSize: 2, total: 50 }}
      />,
    )
    expect(screen.getByText('Server Row 11')).toBeInTheDocument()
    expect(screen.getAllByText('…').length).toBeGreaterThan(0)
  })

  it('GlassWatermark renders hidden overlay with crisp CSS backgroundSize', () => {
    render(
      <GlassProvider theme="light">
        <GlassWatermark content="Internal" data-testid="wm-tile">
          <div data-testid="content">Body</div>
        </GlassWatermark>
      </GlassProvider>,
    )
    const overlay = screen.getByTestId('wm-tile').querySelector('.gm-watermark-overlay') as HTMLDivElement
    expect(overlay).toHaveAttribute('aria-hidden', 'true')
    expect(overlay.style.backgroundSize).toMatch(/^\d+px \d+px$/)
    expect(screen.getByTestId('content')).toHaveTextContent('Body')
  })
})
