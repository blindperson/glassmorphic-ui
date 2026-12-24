'use client'

import { forwardRef, type CSSProperties, type HTMLAttributes, type ReactNode } from 'react'
import { join } from '../../utils/internal.js'

export type GlassSkeletonVariant = 'text' | 'rectangular' | 'circular'
export type GlassSkeletonAnimation = 'pulse' | 'wave' | 'none'
export type GlassSkeletonSize = 'sm' | 'md' | 'lg'

export type GlassSkeletonProps = Omit<HTMLAttributes<HTMLDivElement>, 'children'> & {
  loading?: boolean
  children?: ReactNode
  variant?: GlassSkeletonVariant
  lines?: number
  width?: CSSProperties['width']
  height?: CSSProperties['height']
  size?: GlassSkeletonSize
  animation?: GlassSkeletonAnimation
  label?: string
}

export const GlassSkeleton = forwardRef<HTMLDivElement, GlassSkeletonProps>(function GlassSkeleton({
  loading = true,
  children,
  variant = 'text',
  lines = 1,
  width,
  height,
  size = 'md',
  animation = 'pulse',
  label = '加载中',
  className,
  style,
  role,
  'aria-live': ariaLive,
  'aria-atomic': ariaAtomic,
  ...props
}, ref) {
  const safeLines = Number.isFinite(lines) ? Math.min(20, Math.max(1, Math.floor(lines))) : 1
  const normalizedLabel = label.trim() || '加载中'
  const circleDimension = width ?? height
  const shapeStyle: CSSProperties = variant === 'circular'
    ? { width: circleDimension, height: circleDimension }
    : { width, height }

  return (
    <div
      {...props}
      ref={ref}
      className={join('gm-skeleton', `gm-skeleton-${variant}`, `gm-skeleton-${size}`, `gm-skeleton-${animation}`, className)}
      style={style}
      role={loading ? 'status' : role}
      aria-live={loading ? 'polite' : ariaLive}
      aria-atomic={loading ? true : ariaAtomic}
      aria-busy={loading || undefined}
    >
      {loading ? (
        <>
          <span className="gm-sr-only">{normalizedLabel}</span>
          <div className="gm-skeleton-shapes" aria-hidden="true">
            {variant === 'text'
              ? Array.from({ length: safeLines }, (_, index) => (
                  <span
                    key={index}
                    className={join('gm-skeleton-shape', 'gm-skeleton-line', index === safeLines - 1 && 'gm-skeleton-line-last')}
                    style={shapeStyle}
                  />
                ))
              : <span className="gm-skeleton-shape" style={shapeStyle} />}
          </div>
        </>
      ) : children}
    </div>
  )
})
