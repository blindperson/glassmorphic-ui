'use client'

import { forwardRef, useId, useState, type CSSProperties, type InputHTMLAttributes, type ReactNode } from 'react'
import { useGlass } from '../config-provider/index.js'
import { join } from '../../utils/internal.js'

function normalizeSliderValue(value: number, min: number, max: number) {
  const fallback = Number.isFinite(min) ? min : 0
  if (!Number.isFinite(value)) return fallback
  if (!Number.isFinite(min) || !Number.isFinite(max) || max < min) return fallback
  return Math.min(max, Math.max(min, value))
}

export type GlassSliderProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'type' | 'size' | 'value' | 'defaultValue' | 'min' | 'max' | 'step' | 'prefix'
> & {
  value?: number
  defaultValue?: number
  onValueChange?: (value: number) => void
  min?: number
  max?: number
  step?: number
  label: ReactNode
  size?: 'sm' | 'md' | 'lg'
  showValue?: boolean
  formatValue?: (value: number) => ReactNode
  /** Labeled scale ticks along the track; clicking a mark jumps to that value */
  marks?: Record<number, ReactNode>
  /** Whether to highlight the filled track segment from min to value (default true) */
  included?: boolean
  prefix?: ReactNode
  suffix?: ReactNode
  hint?: ReactNode
  error?: ReactNode
}

export const GlassSlider = forwardRef<HTMLInputElement, GlassSliderProps>(function GlassSlider({
  value: controlledValue,
  defaultValue = 0,
  onValueChange,
  min = 0,
  max = 100,
  step = 1,
  label,
  size: suppliedSize,
  showValue = true,
  formatValue,
  marks,
  included = true,
  prefix,
  suffix,
  hint,
  error,
  disabled: suppliedDisabled,
  className,
  id: suppliedId,
  onChange: consumerOnChange,
  style,
  'aria-describedby': consumerDescribedBy,
  'aria-invalid': consumerInvalid,
  'aria-valuetext': consumerValueText,
  ...props
}, ref) {
  const { componentSize, componentDisabled } = useGlass()
  const size = suppliedSize ?? componentSize
  const disabled = suppliedDisabled ?? componentDisabled

  const generatedId = useId()
  const id = suppliedId ?? `gm-slider-${generatedId}`
  const hintId = `${id}-hint`
  const errorId = `${id}-error`
  const isControlled = controlledValue !== undefined
  const safeMin = Number.isFinite(min) ? min : 0
  const safeMax = Number.isFinite(max) && max >= safeMin ? max : safeMin
  const safeStep = Number.isFinite(step) && step > 0 ? step : 1
  const [internalValue, setInternalValue] = useState(() => normalizeSliderValue(defaultValue, safeMin, safeMax))
  const currentValue = isControlled ? controlledValue : internalValue
  const normalizedValue = normalizeSliderValue(currentValue, safeMin, safeMax)
  const percent = safeMax <= safeMin ? 0 : Math.min(100, Math.max(0, ((normalizedValue - safeMin) / (safeMax - safeMin)) * 100))
  const displayedValue = formatValue ? formatValue(normalizedValue) : normalizedValue
  const formattedValueText = formatValue && typeof displayedValue === 'string' && displayedValue !== String(normalizedValue)
    ? displayedValue
    : undefined
  const describedBy = [consumerDescribedBy, hint ? hintId : undefined, error ? errorId : undefined]
    .filter(Boolean)
    .join(' ') || undefined
  const sliderStyle = { ...style, '--gm-slider-percent': included ? `${percent}%` : '0%' } as CSSProperties

  const commitValue = (rawNext: number) => {
    const nextValue = normalizeSliderValue(rawNext, safeMin, safeMax)
    if (!isControlled) setInternalValue(nextValue)
    onValueChange?.(nextValue)
  }

  const onChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const valueAsNumber = event.currentTarget.valueAsNumber
    const rawNextValue = Number.isFinite(valueAsNumber) ? valueAsNumber : Number(event.currentTarget.value)
    commitValue(rawNextValue)
    consumerOnChange?.(event)
  }

  const markEntries = marks
    ? Object.entries(marks)
        .map(([k, v]) => ({ num: Number(k), label: v }))
        .filter((entry) => Number.isFinite(entry.num) && entry.num >= safeMin && entry.num <= safeMax)
        .sort((a, b) => a.num - b.num)
    : []

  return (
    <div className={join('gm-slider', `gm-slider-${size}`, Boolean(error) && 'gm-slider-error', className)}>
      <div className="gm-slider-header">
        <label htmlFor={id} className="gm-slider-label">{label}</label>
        {showValue && <output htmlFor={id} className="gm-slider-value">{displayedValue}</output>}
      </div>
      <div className="gm-slider-row">
        {prefix !== undefined && prefix !== null && <span className="gm-slider-affix" aria-hidden="true">{prefix}</span>}
        <div className="gm-slider-track-wrap">
          <input
            {...props}
            ref={ref}
            id={id}
            type="range"
            min={safeMin}
            max={safeMax}
            step={safeStep}
            disabled={disabled}
            {...(isControlled ? { value: normalizedValue } : { defaultValue: normalizedValue })}
            onChange={onChange}
            className="gm-slider-input"
            style={sliderStyle}
            aria-describedby={describedBy}
            aria-invalid={error ? true : consumerInvalid}
            aria-valuetext={consumerValueText ?? formattedValueText}
          />
          {markEntries.length > 0 && (
            <div className="gm-slider-marks">
              {markEntries.map((mark) => {
                const pos = safeMax <= safeMin ? 0 : ((mark.num - safeMin) / (safeMax - safeMin)) * 100
                const isActive = included ? mark.num <= normalizedValue : mark.num === normalizedValue
                return (
                  <button
                    key={mark.num}
                    type="button"
                    disabled={disabled}
                    className={join('gm-slider-mark', isActive && 'gm-slider-mark-active')}
                    style={{ left: `${pos}%` }}
                    onClick={() => !disabled && commitValue(mark.num)}
                  >
                    {mark.label}
                  </button>
                )
              })}
            </div>
          )}
        </div>
        {suffix !== undefined && suffix !== null && <span className="gm-slider-affix" aria-hidden="true">{suffix}</span>}
      </div>
      {hint && <div id={hintId} className="gm-slider-hint">{hint}</div>}
      {error && <div id={errorId} className="gm-slider-error-message" role="alert">{error}</div>}
    </div>
  )
})
