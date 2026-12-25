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

export type GlassDateRange = [string | null, string | null]

export type GlassDatePickerPreset = {
  label: string
  value: string | GlassDateRange
}

export type GlassDatePickerProps = Omit<HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue'> & {
  label?: string
  hint?: string
  error?: string
  value?: string | null
  defaultValue?: string | null
  onChange?: (value: string | null) => void
  /** Enables start/end date-range picking mode */
  range?: boolean
  rangeValue?: GlassDateRange
  defaultRangeValue?: GlassDateRange
  onRangeChange?: (range: GlassDateRange) => void
  /** Quick preset chips inside the calendar popover */
  presets?: GlassDatePickerPreset[]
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
  range = false,
  rangeValue: controlledRange,
  defaultRangeValue = [null, null],
  onRangeChange,
  presets,
  placeholder,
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
  const resolvedPlaceholder = placeholder ?? (range ? '选择起止日期' : '选择日期')

  const generatedId = useId()
  const id = suppliedId ?? `gm-datepicker-${generatedId}`
  const panelId = `${id}-panel`
  const labelId = label ? `${id}-label` : undefined
  const hintId = hint ? `${id}-hint` : undefined
  const errorId = error ? `${id}-error` : undefined
  const describedBy = [errorId, hintId].filter(Boolean).join(' ') || undefined

  const isSingleControlled = controlledValue !== undefined
  const [internalValue, setInternalValue] = useState<string | null>(defaultValue)
  const selected = isSingleControlled ? controlledValue : internalValue

  const isRangeControlled = controlledRange !== undefined
  const [internalRange, setInternalRange] = useState<GlassDateRange>(defaultRangeValue)
  const selectedRange = isRangeControlled ? controlledRange : internalRange
  const [draftStart, setDraftStart] = useState<string | null>(null)

  const todayIso = useMemo(() => getTodayIso(), [])
  const initialRefIso = range ? (selectedRange[0] ?? todayIso) : (selected ?? todayIso)
  const initialParsed = parseIsoDate(initialRefIso) ?? parseIsoDate(todayIso)!
  const [viewYear, setViewYear] = useState(initialParsed.year)
  const [viewMonth, setViewMonth] = useState(initialParsed.month)
  const [open, setOpen] = useState(false)
  const [position, setPosition] = useState<{ top: number; left: number }>({ top: 0, left: 0 })

  const triggerRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)

  const cells = useMemo(() => buildCalendarCells(viewYear, viewMonth), [viewYear, viewMonth])

  const isDisabledDate = useCallback((iso: string) => {
    if (min && iso < min) return true
    if (max && iso > max) return true
    return false
  }, [min, max])

  const openPanel = () => {
    if (disabled) return
    const refIso = range ? (selectedRange[0] ?? todayIso) : (selected ?? todayIso)
    const parsed = parseIsoDate(refIso) ?? parseIsoDate(todayIso)!
    setViewYear(parsed.year)
    setViewMonth(parsed.month)
    setDraftStart(null)
    setOpen(true)
  }

  const closePanel = useCallback((restoreFocus = false) => {
    setOpen(false)
    setDraftStart(null)
    if (restoreFocus) {
      queueMicrotask(() => triggerRef.current?.focus())
    }
  }, [])

  const commitRange = (nextRange: GlassDateRange, shouldClose: boolean) => {
    if (!isRangeControlled) setInternalRange(nextRange)
    onRangeChange?.(nextRange)
    if (shouldClose) closePanel(true)
  }

  const selectIso = (iso: string | null) => {
    if (iso && isDisabledDate(iso)) return
    if (range) {
      if (iso === null) {
        commitRange([null, null], true)
        return
      }
      if (!draftStart) {
        setDraftStart(iso)
        commitRange([iso, null], false)
      } else {
        const ordered: GlassDateRange = iso < draftStart ? [iso, draftStart] : [draftStart, iso]
        setDraftStart(null)
        commitRange(ordered, true)
      }
      return
    }
    if (!isSingleControlled) setInternalValue(iso)
    onChange?.(iso)
    closePanel(true)
  }

  const applyPreset = (preset: GlassDatePickerPreset) => {
    if (Array.isArray(preset.value)) {
      const [s, e] = preset.value
      if ((s && isDisabledDate(s)) || (e && isDisabledDate(e))) return
      commitRange([s, e], true)
    } else {
      if (isDisabledDate(preset.value)) return
      if (range) {
        commitRange([preset.value, preset.value], true)
      } else {
        selectIso(preset.value)
      }
    }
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
    const panelHeight = panelRef.current?.offsetHeight || 348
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
  const hasValue = range ? Boolean(selectedRange[0] || selectedRange[1]) : Boolean(selected)
  const displayLabel = range
    ? (selectedRange[0] || selectedRange[1]
        ? `${selectedRange[0] ?? '…'} → ${selectedRange[1] ?? '…'}`
        : resolvedPlaceholder)
    : (selected || resolvedPlaceholder)

  const rangeStart = range ? (draftStart ?? selectedRange[0]) : null
  const rangeEnd = range ? (draftStart ? null : selectedRange[1]) : null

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
          <span className={join('gm-datepicker-value', !hasValue && 'gm-datepicker-placeholder')}>
            {displayLabel}
          </span>
          <span className="gm-datepicker-icon" aria-hidden="true">📅</span>
        </button>
        {clearable && hasValue && !disabled && (
          <button
            type="button"
            className="gm-datepicker-clear"
            aria-label="清除日期"
            onClick={() => {
              if (range) commitRange([null, null], false)
              else {
                if (!isSingleControlled) setInternalValue(null)
                onChange?.(null)
              }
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
              const isSelected = range
                ? (cell.iso === rangeStart || cell.iso === rangeEnd)
                : selected === cell.iso
              const inRange = Boolean(range && rangeStart && rangeEnd && cell.iso > rangeStart && cell.iso < rangeEnd)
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
                    inRange && 'gm-datepicker-day-in-range',
                    isSelected && 'gm-datepicker-day-selected',
                  )}
                >
                  {cell.day}
                </button>
              )
            })}
          </div>

          {presets && presets.length > 0 && (
            <div className="gm-datepicker-presets">
              {presets.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  className="gm-datepicker-preset-btn"
                  onClick={() => applyPreset(preset)}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          )}

          <div className="gm-datepicker-footer">
            <button
              type="button"
              className="gm-datepicker-today-btn"
              disabled={!canSelectToday}
              onClick={() => selectIso(todayIso)}
            >
              {range ? (draftStart ? '选为结束日' : '今天') : '今天'}
            </button>
            {hasValue && clearable && (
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
