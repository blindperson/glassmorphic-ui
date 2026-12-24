'use client'

import { forwardRef, useId, useState, type CSSProperties, type InputHTMLAttributes, type ReactNode } from 'react'
import { join } from '../../utils/internal.js'

function normalizeSliderValue(value: number, min: number, max: number) {
  const fallback = Number.isFinite(min) ? min : 0
  if (!Number.isFinite(value)) return fallback
  if (!Number.isFinite(min) || !Number.isFinite(max) || max < min) return fallback
  return Math.min(max, Math.max(min, value))
}

export type GlassSliderProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'type' | 'size' | 'value' | 'defaultValue' | 'min' | 'max' | 'step'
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
  size = 'md',
  showValue = true,
  formatValue,
  hint,
  error,
  className,
  id: suppliedId,
  onChange: consumerOnChange,
  style,
  'aria-describedby': consumerDescribedBy,
  'aria-invalid': consumerInvalid,
  'aria-valuetext': consumerValueText,
  ...props
}, ref) {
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
  const sliderStyle = { ...style, '--gm-slider-percent': `${percent}%` } as CSSProperties

  const onChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const valueAsNumber = event.currentTarget.valueAsNumber
    const rawNextValue = Number.isFinite(valueAsNumber) ? valueAsNumber : Number(event.currentTarget.value)
    const nextValue = normalizeSliderValue(rawNextValue, safeMin, safeMax)
    if (!isControlled) setInternalValue(nextValue)
    onValueChange?.(nextValue)
    consumerOnChange?.(event)
  }

  return (
    <div className={join('gm-slider', `gm-slider-${size}`, Boolean(error) && 'gm-slider-error', className)}>
      <div className="gm-slider-header">
        <label htmlFor={id} className="gm-slider-label">{label}</label>
        {showValue && <output htmlFor={id} className="gm-slider-value">{displayedValue}</output>}
      </div>
      <input
        {...props}
        ref={ref}
        id={id}
        type="range"
        min={safeMin}
        max={safeMax}
        step={safeStep}
        {...(isControlled ? { value: normalizedValue } : { defaultValue: normalizedValue })}
        onChange={onChange}
        className="gm-slider-input"
        style={sliderStyle}
        aria-describedby={describedBy}
        aria-invalid={error ? true : consumerInvalid}
        aria-valuetext={consumerValueText ?? formattedValueText}
      />
      {hint && <div id={hintId} className="gm-slider-hint">{hint}</div>}
      {error && <div id={errorId} className="gm-slider-error-message" role="alert">{error}</div>}
    </div>
  )
})
