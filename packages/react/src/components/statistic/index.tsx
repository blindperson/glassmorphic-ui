'use client'

import { forwardRef, type HTMLAttributes, type ReactNode } from 'react'
import type { GlassVariant } from '../config-provider/index.js'
import { GlassSkeleton } from '../skeleton/index.js'
import { join } from '../../utils/internal.js'

export type GlassStatisticTrend = 'up' | 'down' | 'flat'

export type GlassStatisticProps = Omit<HTMLAttributes<HTMLDivElement>, 'title' | 'prefix'> & {
  title: ReactNode
  value: number | string
  precision?: number
  groupSeparator?: string
  prefix?: ReactNode
  suffix?: ReactNode
  trend?: GlassStatisticTrend
  trendLabel?: ReactNode
  description?: ReactNode
  loading?: boolean
  size?: 'sm' | 'md' | 'lg'
  variant?: GlassVariant | 'plain'
}

const trendArrows: Record<GlassStatisticTrend, string> = {
  up: '↑',
  down: '↓',
  flat: '→',
}

function formatNumericValue(value: number | string, precision?: number, groupSeparator = ','): string {
  if (typeof value === 'string') return value
  if (!Number.isFinite(value)) return '—'
  const fixed = precision !== undefined && precision >= 0 ? value.toFixed(Math.floor(precision)) : String(value)
  const [integerPart, decimalPart] = fixed.split('.')
  const grouped = groupSeparator
    ? integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, groupSeparator)
    : integerPart
  return decimalPart !== undefined ? `${grouped}.${decimalPart}` : grouped
}

export const GlassStatistic = forwardRef<HTMLDivElement, GlassStatisticProps>(function GlassStatistic({
  title,
  value,
  precision,
  groupSeparator = ',',
  prefix,
  suffix,
  trend,
  trendLabel,
  description,
  loading = false,
  size = 'md',
  variant = 'thick',
  className,
  ...props
}, ref) {
  const formatted = formatNumericValue(value, precision, groupSeparator)
  const surfaceClass = variant === 'plain' ? 'gm-statistic-plain' : `gm-glass-${variant}`

  return (
    <div
      {...props}
      ref={ref}
      className={join('gm-statistic', `gm-statistic-${size}`, surfaceClass, className)}
    >
      <div className="gm-statistic-header">
        <span className="gm-statistic-title">{title}</span>
        {trend && trendLabel && (
          <span className={join('gm-statistic-trend', `gm-statistic-trend-${trend}`)}>
            <span aria-hidden="true">{trendArrows[trend]}</span>
            <span>{trendLabel}</span>
          </span>
        )}
      </div>

      {loading ? (
        <div className="gm-statistic-loading">
          <GlassSkeleton variant="text" lines={1} size="lg" />
        </div>
      ) : (
        <div className="gm-statistic-value">
          {prefix && <span className="gm-statistic-prefix">{prefix}</span>}
          <span className="gm-statistic-number">{formatted}</span>
          {suffix && <span className="gm-statistic-suffix">{suffix}</span>}
        </div>
      )}

      {description && <div className="gm-statistic-description">{description}</div>}
    </div>
  )
})
