'use client'

import { forwardRef, useId, type CSSProperties, type HTMLAttributes, type ReactNode } from 'react'
import { join } from '../../utils/internal.js'

export type GlassProgressTone = 'neutral' | 'info' | 'success' | 'warning' | 'danger'
export type GlassProgressSize = 'sm' | 'md' | 'lg'
export type GlassProgressType = 'line' | 'circle' | 'dashboard'

export type GlassProgressProps = Omit<HTMLAttributes<HTMLDivElement>, 'children'> & {
  type?: GlassProgressType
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
  /** Segmented step count for line progress (e.g. password strength or milestones) */
  steps?: number
  /** Custom active indicator stroke/fill color */
  strokeColor?: string
  /** Diameter in px for circle / dashboard modes */
  width?: number
}

const CIRCLE_DIAMETERS: Record<GlassProgressSize, number> = {
  sm: 84,
  md: 112,
  lg: 144,
}

const CIRCLE_STROKES: Record<GlassProgressSize, number> = {
  sm: 6,
  md: 8,
  lg: 10,
}

export const GlassProgress = forwardRef<HTMLDivElement, GlassProgressProps>(function GlassProgress({
  type = 'line',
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
  steps,
  strokeColor,
  width,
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
      : (type === 'line' ? normalizedValue : `${Math.round(percent)}%`)
  const formattedValueText = displayedValue !== undefined
    && (typeof displayedValue === 'string' || typeof displayedValue === 'number')
    ? String(displayedValue)
    : undefined

  const progressStyle = {
    ...style,
    '--gm-progress-percent': `${percent}%`,
    ...(strokeColor ? { '--gm-progress-stroke-color': strokeColor } : {}),
  } as CSSProperties

  if (type === 'circle' || type === 'dashboard') {
    const diameter = width && width > 40 ? width : CIRCLE_DIAMETERS[size]
    const strokeWidth = CIRCLE_STROKES[size]
    const radius = (diameter - strokeWidth) / 2
    const circumference = 2 * Math.PI * radius
    const isDashboard = type === 'dashboard'
    const arcFraction = isDashboard ? 0.75 : 1
    const arcLength = circumference * arcFraction
    const filledLength = isIndeterminate ? arcLength * 0.35 : (arcLength * percent) / 100
    const rotation = isDashboard ? 135 : -90

    return (
      <div
        {...props}
        ref={ref}
        className={join(
          'gm-progress',
          'gm-progress-circular',
          `gm-progress-${type}`,
          `gm-progress-${tone}`,
          `gm-progress-${size}`,
          isIndeterminate && 'gm-progress-indeterminate',
          className,
        )}
        style={progressStyle}
      >
        <div
          className="gm-progress-circle-wrap"
          style={{ width: diameter, height: diameter }}
          role="progressbar"
          aria-labelledby={labelId}
          aria-valuemin={safeMin}
          aria-valuemax={safeMax}
          aria-valuenow={isIndeterminate ? undefined : normalizedValue}
          aria-valuetext={isIndeterminate ? undefined : (valueText ?? formattedValueText)}
        >
          <svg
            className="gm-progress-svg"
            width={diameter}
            height={diameter}
            viewBox={`0 0 ${diameter} ${diameter}`}
            aria-hidden="true"
          >
            <circle
              className="gm-progress-circle-track"
              cx={diameter / 2}
              cy={diameter / 2}
              r={radius}
              strokeWidth={strokeWidth}
              strokeDasharray={`${arcLength} ${circumference}`}
              transform={`rotate(${rotation} ${diameter / 2} ${diameter / 2})`}
            />
            <circle
              className="gm-progress-circle-bar"
              cx={diameter / 2}
              cy={diameter / 2}
              r={radius}
              strokeWidth={strokeWidth}
              strokeDasharray={`${filledLength} ${circumference}`}
              transform={`rotate(${rotation} ${diameter / 2} ${diameter / 2})`}
            />
          </svg>
          {showValue && !isIndeterminate && (
            <output className="gm-progress-circle-value">{displayedValue}</output>
          )}
        </div>
        <span id={labelId} className={join('gm-progress-label', hideLabel && 'gm-sr-only')}>{label}</span>
      </div>
    )
  }

  const safeSteps = steps !== undefined && Number.isFinite(steps) && steps >= 2 ? Math.min(20, Math.floor(steps)) : undefined
  const activeSteps = safeSteps ? Math.round((percent / 100) * safeSteps) : 0

  return (
    <div
      {...props}
      ref={ref}
      className={join(
        'gm-progress',
        `gm-progress-${tone}`,
        `gm-progress-${size}`,
        isIndeterminate && 'gm-progress-indeterminate',
        Boolean(safeSteps) && 'gm-progress-stepped',
        className,
      )}
      style={progressStyle}
    >
      <div className="gm-progress-header">
        <span id={labelId} className={join('gm-progress-label', hideLabel && 'gm-sr-only')}>{label}</span>
        {showValue && !isIndeterminate && <output className="gm-progress-value">{displayedValue}</output>}
      </div>
      {safeSteps ? (
        <div
          className="gm-progress-steps"
          role="progressbar"
          aria-labelledby={labelId}
          aria-valuemin={safeMin}
          aria-valuemax={safeMax}
          aria-valuenow={isIndeterminate ? undefined : normalizedValue}
          aria-valuetext={isIndeterminate ? undefined : (valueText ?? formattedValueText)}
        >
          {Array.from({ length: safeSteps }, (_, idx) => (
            <span
              key={idx}
              className={join('gm-progress-step', idx < activeSteps && 'gm-progress-step-active')}
              aria-hidden="true"
            />
          ))}
        </div>
      ) : (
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
      )}
    </div>
  )
})
