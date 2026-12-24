'use client'

import {
  forwardRef,
  useEffect,
  useId,
  useState,
  type InputHTMLAttributes,
  type KeyboardEvent,
  type ReactNode,
} from 'react'
import { join } from '../../utils/internal.js'

export type GlassInputNumberProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'value' | 'defaultValue' | 'onChange' | 'size' | 'prefix' | 'type'> & {
  label?: string
  hint?: string
  error?: string
  value?: number | null
  defaultValue?: number | null
  onValueChange?: (value: number | null) => void
  min?: number
  max?: number
  step?: number
  precision?: number
  prefix?: ReactNode
  suffix?: ReactNode
  controls?: boolean
  size?: 'sm' | 'md' | 'lg'
}

function getDecimalPlaces(step: number, precision?: number): number {
  if (precision !== undefined && Number.isFinite(precision) && precision >= 0) {
    return Math.floor(precision)
  }
  const text = String(step)
  const dot = text.indexOf('.')
  return dot === -1 ? 0 : text.length - dot - 1
}

function clampAndRound(value: number, min: number, max: number, decimals: number): number {
  const clamped = Math.min(Math.max(value, min), max)
  if (decimals <= 0) return Math.round(clamped)
  const factor = 10 ** decimals
  return Math.round(clamped * factor) / factor
}

function formatNumber(value: number | null, precision?: number): string {
  if (value === null || !Number.isFinite(value)) return ''
  if (precision !== undefined && Number.isFinite(precision) && precision >= 0) {
    return value.toFixed(Math.floor(precision))
  }
  return String(value)
}

export const GlassInputNumber = forwardRef<HTMLInputElement, GlassInputNumberProps>(function GlassInputNumber({
  label,
  hint,
  error,
  value: controlledValue,
  defaultValue = null,
  onValueChange,
  min = -Infinity,
  max = Infinity,
  step = 1,
  precision,
  prefix,
  suffix,
  controls = true,
  size = 'md',
  disabled = false,
  readOnly = false,
  id: suppliedId,
  className,
  onBlur,
  onKeyDown,
  ...props
}, ref) {
  const generatedId = useId()
  const id = suppliedId ?? `gm-input-number-${generatedId}`
  const isControlled = controlledValue !== undefined
  const decimals = getDecimalPlaces(step, precision)

  const [internalValue, setInternalValue] = useState<number | null>(defaultValue)
  const currentValue = isControlled ? controlledValue : internalValue
  const [draft, setDraft] = useState<string>(() => formatNumber(currentValue, precision))

  useEffect(() => {
    setDraft(formatNumber(currentValue, precision))
  }, [currentValue, precision])

  const hintId = hint ? `${id}-hint` : undefined
  const errorId = error ? `${id}-error` : undefined
  const describedBy = [errorId, hintId, props['aria-describedby']].filter(Boolean).join(' ') || undefined

  const commitValue = (next: number | null) => {
    const resolved = next === null ? null : clampAndRound(next, min, max, decimals)
    if (!isControlled) setInternalValue(resolved)
    setDraft(formatNumber(resolved, precision))
    if (resolved !== currentValue) {
      onValueChange?.(resolved)
    }
  }

  const stepBy = (delta: number) => {
    if (disabled || readOnly) return
    const base = currentValue ?? (Number.isFinite(min) ? min : 0)
    commitValue(base + delta)
  }

  const handleInputChange = (raw: string) => {
    setDraft(raw)
    const trimmed = raw.trim()
    if (trimmed === '') {
      if (!isControlled) setInternalValue(null)
      onValueChange?.(null)
      return
    }
    if (trimmed === '-' || trimmed === '.' || trimmed === '-.') return
    const parsed = Number(trimmed)
    if (Number.isFinite(parsed)) {
      if (!isControlled) setInternalValue(parsed)
      onValueChange?.(parsed)
    }
  }

  const handleBlur = (event: React.FocusEvent<HTMLInputElement>) => {
    const trimmed = draft.trim()
    if (trimmed === '') {
      commitValue(null)
    } else {
      const parsed = Number(trimmed)
      if (Number.isFinite(parsed)) {
        commitValue(parsed)
      } else {
        setDraft(formatNumber(currentValue, precision))
      }
    }
    onBlur?.(event)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    onKeyDown?.(event)
    if (event.defaultPrevented || disabled || readOnly) return
    if (event.key === 'ArrowUp') {
      event.preventDefault()
      stepBy(step)
    } else if (event.key === 'ArrowDown') {
      event.preventDefault()
      stepBy(-step)
    } else if (event.key === 'PageUp') {
      event.preventDefault()
      stepBy(step * 10)
    } else if (event.key === 'PageDown') {
      event.preventDefault()
      stepBy(-step * 10)
    } else if (event.key === 'Home' && Number.isFinite(min)) {
      event.preventDefault()
      commitValue(min)
    } else if (event.key === 'End' && Number.isFinite(max)) {
      event.preventDefault()
      commitValue(max)
    } else if (event.key === 'Enter') {
      const parsed = Number(draft.trim())
      if (draft.trim() !== '' && Number.isFinite(parsed)) {
        commitValue(parsed)
      }
    }
  }

  const atMin = currentValue !== null && Number.isFinite(min) && currentValue <= min
  const atMax = currentValue !== null && Number.isFinite(max) && currentValue >= max

  return (
    <div className={join('gm-input-field', 'gm-input-number-field', className)}>
      {label && <label htmlFor={id}>{label}</label>}
      <div
        className={join(
          'gm-input-wrap',
          'gm-input-number-wrap',
          `gm-input-number-${size}`,
          Boolean(error) && 'gm-input-wrap-error',
          disabled && 'gm-input-wrap-disabled',
        )}
      >
        {controls && (
          <button
            type="button"
            className="gm-input-number-btn gm-input-number-dec"
            aria-label={label ? `减少 ${label}` : '减少'}
            tabIndex={-1}
            disabled={disabled || readOnly || atMin}
            onClick={() => stepBy(-step)}
          >
            −
          </button>
        )}
        {prefix && <span className="gm-input-affix gm-input-prefix" aria-hidden="true">{prefix}</span>}
        <input
          {...props}
          ref={ref}
          id={id}
          type="text"
          inputMode="decimal"
          role="spinbutton"
          value={draft}
          disabled={disabled}
          readOnly={readOnly}
          aria-valuemin={Number.isFinite(min) ? min : undefined}
          aria-valuemax={Number.isFinite(max) ? max : undefined}
          aria-valuenow={currentValue !== null && Number.isFinite(currentValue) ? currentValue : undefined}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          onChange={(event) => handleInputChange(event.target.value)}
          onBlur={handleBlur}
          onKeyDown={handleKeyDown}
          className="gm-input gm-input-number-input"
        />
        {suffix && <span className="gm-input-affix gm-input-suffix" aria-hidden="true">{suffix}</span>}
        {controls && (
          <button
            type="button"
            className="gm-input-number-btn gm-input-number-inc"
            aria-label={label ? `增加 ${label}` : '增加'}
            tabIndex={-1}
            disabled={disabled || readOnly || atMax}
            onClick={() => stepBy(step)}
          >
            +
          </button>
        )}
      </div>
      {hint && <span id={hintId} className="gm-input-hint">{hint}</span>}
      {error && <span id={errorId} className="gm-input-error" role="alert">{error}</span>}
    </div>
  )
})
