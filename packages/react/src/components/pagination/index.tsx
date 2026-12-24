'use client'

import { forwardRef, useState, type HTMLAttributes, type KeyboardEvent, type ReactNode } from 'react'
import { join } from '../../utils/internal.js'

export type GlassPaginationProps = Omit<HTMLAttributes<HTMLElement>, 'onChange'> & {
  total: number
  current?: number
  defaultCurrent?: number
  pageSize?: number
  defaultPageSize?: number
  onChange?: (page: number, pageSize: number) => void
  onPageSizeChange?: (pageSize: number, nextPage: number) => void
  showSizeChanger?: boolean
  pageSizeOptions?: number[]
  showQuickJumper?: boolean
  showTotal?: boolean | ((total: number, range: [number, number]) => ReactNode)
  simple?: boolean
  size?: 'sm' | 'md'
  disabled?: boolean
  ariaLabel?: string
}

function buildPages(current: number, pageCount: number): Array<number | 'ellipsis-left' | 'ellipsis-right'> {
  if (pageCount <= 7) {
    return Array.from({ length: pageCount }, (_, idx) => idx + 1)
  }
  const items: Array<number | 'ellipsis-left' | 'ellipsis-right'> = [1]
  const left = Math.max(2, current - 1)
  const right = Math.min(pageCount - 1, current + 1)

  if (left > 2) items.push('ellipsis-left')
  for (let p = left; p <= right; p += 1) items.push(p)
  if (right < pageCount - 1) items.push('ellipsis-right')
  items.push(pageCount)
  return items
}

export const GlassPagination = forwardRef<HTMLElement, GlassPaginationProps>(function GlassPagination({
  total,
  current: controlledCurrent,
  defaultCurrent = 1,
  pageSize: controlledPageSize,
  defaultPageSize = 10,
  onChange,
  onPageSizeChange,
  showSizeChanger = false,
  pageSizeOptions = [10, 20, 50, 100],
  showQuickJumper = false,
  showTotal = false,
  simple = false,
  size = 'md',
  disabled = false,
  ariaLabel = '分页导航',
  className,
  ...props
}, ref) {
  const safeTotal = Math.max(0, Math.floor(total))
  const isCurrentControlled = controlledCurrent !== undefined
  const isSizeControlled = controlledPageSize !== undefined

  const [internalCurrent, setInternalCurrent] = useState(Math.max(1, defaultCurrent))
  const [internalPageSize, setInternalPageSize] = useState(Math.max(1, defaultPageSize))
  const [jumpInput, setJumpInput] = useState('')

  const pageSize = Math.max(1, isSizeControlled ? controlledPageSize : internalPageSize)
  const pageCount = Math.max(1, Math.ceil(safeTotal / pageSize))
  const rawCurrent = isCurrentControlled ? controlledCurrent : internalCurrent
  const current = Math.min(Math.max(1, rawCurrent), pageCount)

  const startItem = safeTotal === 0 ? 0 : (current - 1) * pageSize + 1
  const endItem = Math.min(safeTotal, current * pageSize)

  const commitPage = (next: number) => {
    if (disabled) return
    const clamped = Math.min(Math.max(1, next), pageCount)
    if (clamped === current) return
    if (!isCurrentControlled) setInternalCurrent(clamped)
    onChange?.(clamped, pageSize)
  }

  const handleSizeChange = (nextSize: number) => {
    if (disabled || !Number.isFinite(nextSize) || nextSize < 1) return
    const nextPageCount = Math.max(1, Math.ceil(safeTotal / nextSize))
    const nextPage = Math.min(current, nextPageCount)
    if (!isSizeControlled) setInternalPageSize(nextSize)
    if (!isCurrentControlled) setInternalCurrent(nextPage)
    onPageSizeChange?.(nextSize, nextPage)
    onChange?.(nextPage, nextSize)
  }

  const commitJump = () => {
    const parsed = Number.parseInt(jumpInput.trim(), 10)
    setJumpInput('')
    if (Number.isFinite(parsed)) {
      commitPage(parsed)
    }
  }

  const onJumpKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      event.preventDefault()
      commitJump()
    }
  }

  const pages = buildPages(current, pageCount)

  return (
    <nav
      {...props}
      ref={ref}
      aria-label={ariaLabel}
      className={join('gm-pagination', `gm-pagination-${size}`, simple && 'gm-pagination-simple', disabled && 'gm-pagination-disabled', className)}
    >
      {showTotal && (
        <span className="gm-pagination-total">
          {typeof showTotal === 'function'
            ? showTotal(safeTotal, [startItem, endItem])
            : `共 ${safeTotal} 条`}
        </span>
      )}

      <div className="gm-pagination-list">
        <button
          type="button"
          className="gm-pagination-btn gm-pagination-nav"
          aria-label="上一页"
          disabled={disabled || current <= 1}
          onClick={() => commitPage(current - 1)}
        >
          ‹
        </button>

        {simple ? (
          <span className="gm-pagination-simple-status" aria-live="polite">
            <b>{current}</b>
            <span className="gm-pagination-slash">/</span>
            <span>{pageCount}</span>
          </span>
        ) : (
          pages.map((item) => {
            if (item === 'ellipsis-left' || item === 'ellipsis-right') {
              const target = item === 'ellipsis-left' ? Math.max(1, current - 5) : Math.min(pageCount, current + 5)
              return (
                <button
                  key={item}
                  type="button"
                  className="gm-pagination-btn gm-pagination-ellipsis"
                  aria-label={item === 'ellipsis-left' ? '向前 5 页' : '向后 5 页'}
                  disabled={disabled}
                  onClick={() => commitPage(target)}
                >
                  •••
                </button>
              )
            }
            const active = item === current
            return (
              <button
                key={item}
                type="button"
                className={join('gm-pagination-btn', active && 'gm-pagination-btn-active')}
                aria-current={active ? 'page' : undefined}
                aria-label={`第 ${item} 页`}
                disabled={disabled}
                onClick={() => commitPage(item)}
              >
                {item}
              </button>
            )
          })
        )}

        <button
          type="button"
          className="gm-pagination-btn gm-pagination-nav"
          aria-label="下一页"
          disabled={disabled || current >= pageCount}
          onClick={() => commitPage(current + 1)}
        >
          ›
        </button>
      </div>

      {showSizeChanger && !simple && (
        <label className="gm-pagination-sizer">
          <span className="gm-sr-only">每页条数</span>
          <select
            className="gm-pagination-select"
            aria-label="每页条数"
            value={pageSize}
            disabled={disabled}
            onChange={(event) => handleSizeChange(Number(event.target.value))}
          >
            {pageSizeOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt} 条/页
              </option>
            ))}
          </select>
        </label>
      )}

      {showQuickJumper && !simple && (
        <label className="gm-pagination-jumper">
          <span>跳至</span>
          <input
            type="text"
            inputMode="numeric"
            className="gm-pagination-jump-input"
            aria-label="跳转页码"
            value={jumpInput}
            disabled={disabled}
            placeholder={String(current)}
            onChange={(event) => setJumpInput(event.target.value.replace(/[^\d]/g, ''))}
            onKeyDown={onJumpKeyDown}
            onBlur={commitJump}
          />
          <span>页</span>
        </label>
      )}
    </nav>
  )
})
