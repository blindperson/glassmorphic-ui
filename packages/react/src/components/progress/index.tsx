'use client'

import { forwardRef, useId, type CSSProperties, type HTMLAttributes, type ReactNode } from 'react'
import { join } from '../../utils/internal.js'

export type GlassProgressTone = 'neutral' | 'info' | 'success' | 'warning' | 'danger'
export type GlassProgressSize = 'sm' | 'md' | 'lg'

export type GlassProgressProps = Omit<HTMLAttributes<HTMLDivElement>, 'children'> & {
  value?: number
  min?: number
  max?: number
  label: ReactNode
  showValue?: boolean
  hideLabel?: boolean
  formatValue?: (value: number) => ReactNode
  valueText?: string
  tone?: GlassProgressTone
  size?: GlassProgressSize
}

export const GlassProgress = forwardRef<HTMLDivElement, GlassProgressProps>(function GlassProgress({
  value,
  min = 0,
  max = 100,
  label,
  showValue = true,
  hideLabel = false,
  formatValue,
  valueText,
  tone = 'info',
  size = 'md',
  className,
  style,
  ...props
}, ref) {
  const generatedId = useId()
  const labelId = `gm-progress-${generatedId}-label`
  const safeMin = Number.isFinite(min) ? min : 0
  const safeMax = Number.isFinite(max) && max >= safeMin ? max : safeMin
  const isIndeterminate = value === undefined
  const normalizedValue = isIndeterminate
    ? safeMin
    : Number.isFinite(value)
      ? Math.min(safeMax, Math.max(safeMin, value))
      : safeMin
  const percent = isIndeterminate || safeMax <= safeMin
    ? 0
    : Math.min(100, Math.max(0, ((normalizedValue - safeMin) / (safeMax - safeMin)) * 100))
  const displayedValue = isIndeterminate
    ? undefined
    : formatValue
      ? formatValue(normalizedValue)
      : normalizedValue
  const formattedValueText = displayedValue !== undefined
    && (typeof displayedValue === 'string' || typeof displayedValue === 'number')
    ? String(displayedValue)
    : undefined
  const progressStyle = { ...style, '--gm-progress-percent': `${percent}%` } as CSSProperties

  return (
    <div
      {...props}
      ref={ref}
      className={join(
        'gm-progress',
        `gm-progress-${tone}`,
        `gm-progress-${size}`,
        isIndeterminate && 'gm-progress-indeterminate',
        className,
      )}
      style={progressStyle}
    >
      <div className="gm-progress-header">
        <span id={labelId} className={join('gm-progress-label', hideLabel && 'gm-sr-only')}>{label}</span>
        {showValue && !isIndeterminate && <output className="gm-progress-value">{displayedValue}</output>}
      </div>
      <div
        className="gm-progress-track"
        role="progressbar"
        aria-labelledby={labelId}
        aria-valuemin={safeMin}
        aria-valuemax={safeMax}
        aria-valuenow={isIndeterminate ? undefined : normalizedValue}
        aria-valuetext={isIndeterminate ? undefined : (valueText ?? formattedValueText)}
      >
        <span className="gm-progress-indicator" />
      </div>
    </div>
  )
})
