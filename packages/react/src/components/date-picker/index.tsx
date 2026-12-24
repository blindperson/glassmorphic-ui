'use client'

import {
  forwardRef,
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type HTMLAttributes,
} from 'react'
import { createPortal } from 'react-dom'
import { useGlass } from '../config-provider/index.js'
import { computeFloatingPosition, join, mergeRefs } from '../../utils/internal.js'

export type GlassDatePickerProps = Omit<HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue'> & {
  label?: string
  hint?: string
  error?: string
  value?: string | null
  defaultValue?: string | null
  onChange?: (value: string | null) => void
  placeholder?: string
  min?: string
  max?: string
  size?: 'sm' | 'md' | 'lg'
  clearable?: boolean
  disabled?: boolean
}

const WEEKDAYS = ['日', '一', '二', '三', '四', '五', '六']

function parseIsoDate(value?: string | null): { year: number; month: number; day: number } | null {
  if (!value) return null
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim())
  if (!match) return null
  const year = Number(match[1])
  const month = Number(match[2])
  const day = Number(match[3])
  if (month < 1 || month > 12 || day < 1 || day > 31) return null
  const check = new Date(year, month - 1, day)
  if (check.getFullYear() !== year || check.getMonth() !== month - 1 || check.getDate() !== day) return null
  return { year, month, day }
}

function formatIsoDate(year: number, month: number, day: number): string {
  return `${String(year).padStart(4, '0')}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`
}

function getTodayIso(): string {
  const now = new Date()
  return formatIsoDate(now.getFullYear(), now.getMonth() + 1, now.getDate())
}

function buildCalendarCells(year: number, month: number) {
  const firstWeekday = new Date(year, month - 1, 1).getDay()
  const daysInMonth = new Date(year, month, 0).getDate()
  const prevMonthDate = new Date(year, month - 1, 0)
  const prevYear = prevMonthDate.getFullYear()
  const prevMonth = prevMonthDate.getMonth() + 1
  const daysInPrev = prevMonthDate.getDate()

  const nextMonthDate = new Date(year, month, 1)
  const nextYear = nextMonthDate.getFullYear()
  const nextMonth = nextMonthDate.getMonth() + 1

  const cells: Array<{ iso: string; day: number; inMonth: boolean }> = []
  for (let i = firstWeekday - 1; i >= 0; i -= 1) {
    const day = daysInPrev - i
    cells.push({ iso: formatIsoDate(prevYear, prevMonth, day), day, inMonth: false })
  }
  for (let day = 1; day <= daysInMonth; day += 1) {
    cells.push({ iso: formatIsoDate(year, month, day), day, inMonth: true })
  }
  let trailing = 1
  while (cells.length < 42) {
    cells.push({ iso: formatIsoDate(nextYear, nextMonth, trailing), day: trailing, inMonth: false })
    trailing += 1
  }
  return cells
}

export const GlassDatePicker = forwardRef<HTMLButtonElement, GlassDatePickerProps>(function GlassDatePicker({
  label,
  hint,
  error,
  value: controlledValue,
  defaultValue = null,
  onChange,
  placeholder = '选择日期',
  min,
  max,
  size: suppliedSize,
  clearable = true,
  disabled: suppliedDisabled,
  id: suppliedId,
  className,
  ...props
}, ref) {
  const { theme, reduceTransparency, tokenStyle, componentSize, componentDisabled } = useGlass()
  const size = suppliedSize ?? componentSize
  const disabled = suppliedDisabled ?? componentDisabled
  const generatedId = useId()
  const id = suppliedId ?? `gm-datepicker-${generatedId}`
  const panelId = `${id}-panel`
  const labelId = label ? `${id}-label` : undefined
  const hintId = hint ? `${id}-hint` : undefined
  const errorId = error ? `${id}-error` : undefined
  const describedBy = [errorId, hintId].filter(Boolean).join(' ') || undefined

  const isControlled = controlledValue !== undefined
  const [internalValue, setInternalValue] = useState<string | null>(defaultValue)
  const selected = isControlled ? controlledValue : internalValue

  const initialParsed = parseIsoDate(selected) ?? parseIsoDate(getTodayIso())!
  const [viewYear, setViewYear] = useState(initialParsed.year)
  const [viewMonth, setViewMonth] = useState(initialParsed.month)
  const [open, setOpen] = useState(false)
  const [position, setPosition] = useState<{ top: number; left: number }>({ top: 0, left: 0 })

  const triggerRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)

  const todayIso = useMemo(() => getTodayIso(), [])
  const cells = useMemo(() => buildCalendarCells(viewYear, viewMonth), [viewYear, viewMonth])

  const isDisabledDate = useCallback((iso: string) => {
    if (min && iso < min) return true
    if (max && iso > max) return true
    return false
  }, [min, max])

  const openPanel = () => {
    if (disabled) return
    const parsed = parseIsoDate(selected) ?? parseIsoDate(todayIso)!
    setViewYear(parsed.year)
    setViewMonth(parsed.month)
    setOpen(true)
  }

  const closePanel = useCallback((restoreFocus = false) => {
    setOpen(false)
    if (restoreFocus) {
      queueMicrotask(() => triggerRef.current?.focus())
    }
  }, [])

  const selectIso = (iso: string | null) => {
    if (iso && isDisabledDate(iso)) return
    if (!isControlled) setInternalValue(iso)
    onChange?.(iso)
    closePanel(true)
  }

  const shiftMonth = (delta: number) => {
    const next = new Date(viewYear, viewMonth - 1 + delta, 1)
    setViewYear(next.getFullYear())
    setViewMonth(next.getMonth() + 1)
  }

  const updatePosition = useCallback(() => {
    const trigger = triggerRef.current
    if (!trigger) return
    const rect = trigger.getBoundingClientRect()
    const panelWidth = panelRef.current?.offsetWidth || 292
    const panelHeight = panelRef.current?.offsetHeight || 328
    const pos = computeFloatingPosition(rect, panelWidth, panelHeight, { offset: 8, margin: 12 })
    setPosition({ top: pos.top, left: pos.left })
  }, [])

  useLayoutEffect(() => {
    if (!open) return
    updatePosition()
  }, [open, viewYear, viewMonth, updatePosition])

  useEffect(() => {
    if (!open) return
    const onPointerDown = (event: MouseEvent) => {
      const target = event.target as Node
      if (triggerRef.current?.contains(target) || panelRef.current?.contains(target)) return
      closePanel(false)
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        closePanel(true)
      }
    }
    const onScrollOrResize = () => updatePosition()
    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    window.addEventListener('resize', onScrollOrResize)
    window.addEventListener('scroll', onScrollOrResize, true)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('resize', onScrollOrResize)
      window.removeEventListener('scroll', onScrollOrResize, true)
    }
  }, [open, closePanel, updatePosition])

  const canSelectToday = !isDisabledDate(todayIso)

  return (
    <div {...props} className={join('gm-input-field', 'gm-datepicker-field', className)}>
      {label && <label id={labelId} htmlFor={id}>{label}</label>}
      <div className="gm-datepicker-control">
        <button
          ref={mergeRefs(triggerRef, ref)}
          id={id}
          type="button"
          disabled={disabled}
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-controls={open ? panelId : undefined}
          aria-labelledby={labelId ? `${labelId} ${id}` : undefined}
          aria-describedby={describedBy}
          aria-invalid={error ? true : undefined}
          onClick={() => (open ? closePanel(false) : openPanel())}
          className={join(
            'gm-datepicker-trigger',
            `gm-datepicker-${size}`,
            open && 'gm-datepicker-trigger-open',
            Boolean(error) && 'gm-input-wrap-error',
            disabled && 'gm-input-wrap-disabled',
          )}
        >
          <span className={join('gm-datepicker-value', !selected && 'gm-datepicker-placeholder')}>
            {selected || placeholder}
          </span>
          <span className="gm-datepicker-icon" aria-hidden="true">📅</span>
        </button>
        {clearable && selected && !disabled && (
          <button
            type="button"
            className="gm-datepicker-clear"
            aria-label="清除日期"
            onClick={() => {
              if (!isControlled) setInternalValue(null)
              onChange?.(null)
            }}
          >
            ×
          </button>
        )}
      </div>

      {hint && <span id={hintId} className="gm-input-hint">{hint}</span>}
      {error && <span id={errorId} className="gm-input-error" role="alert">{error}</span>}

      {open && typeof document !== 'undefined' && createPortal(
        <div
          ref={panelRef}
          id={panelId}
          role="dialog"
          aria-label={label ? `${label} 日历选择` : '日历选择'}
          className={join('gm-datepicker-panel', `gm-theme-${theme}`, reduceTransparency && 'gm-reduce-transparency')}
          style={{ ...tokenStyle, top: position.top, left: position.left }}
        >
          <div className="gm-datepicker-header">
            <div className="gm-datepicker-nav-group">
              <button type="button" className="gm-datepicker-nav-btn" aria-label="上一年" onClick={() => setViewYear((y) => y - 1)}>«</button>
              <button type="button" className="gm-datepicker-nav-btn" aria-label="上个月" onClick={() => shiftMonth(-1)}>‹</button>
            </div>
            <span className="gm-datepicker-title">{viewYear} 年 {viewMonth} 月</span>
            <div className="gm-datepicker-nav-group">
              <button type="button" className="gm-datepicker-nav-btn" aria-label="下个月" onClick={() => shiftMonth(1)}>›</button>
              <button type="button" className="gm-datepicker-nav-btn" aria-label="下一年" onClick={() => setViewYear((y) => y + 1)}>»</button>
            </div>
          </div>

          <div className="gm-datepicker-weekdays" aria-hidden="true">
            {WEEKDAYS.map((wd) => <span key={wd}>{wd}</span>)}
          </div>

          <div className="gm-datepicker-grid" role="grid" aria-label={`${viewYear}年${viewMonth}月`}>
            {cells.map((cell) => {
              const isSelected = selected === cell.iso
              const isToday = todayIso === cell.iso
              const cellDisabled = isDisabledDate(cell.iso)
              return (
                <button
                  key={cell.iso}
                  type="button"
                  disabled={cellDisabled}
                  aria-label={cell.iso}
                  aria-pressed={isSelected}
                  onClick={() => selectIso(cell.iso)}
                  className={join(
                    'gm-datepicker-day',
                    !cell.inMonth && 'gm-datepicker-day-outside',
                    isToday && 'gm-datepicker-day-today',
                    isSelected && 'gm-datepicker-day-selected',
                  )}
                >
                  {cell.day}
                </button>
              )
            })}
          </div>

          <div className="gm-datepicker-footer">
            <button
              type="button"
              className="gm-datepicker-today-btn"
              disabled={!canSelectToday}
              onClick={() => selectIso(todayIso)}
            >
              今天
            </button>
            {selected && clearable && (
              <button
                type="button"
                className="gm-datepicker-clear-btn"
                onClick={() => selectIso(null)}
              >
                清除
              </button>
            )}
          </div>
        </div>,
        document.body,
      )}
    </div>
  )
})
