import {
  forwardRef,
  useId,
  useState,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
} from 'react'
import { join } from './internal.js'

export type GlassAlertTone = 'info' | 'success' | 'warning' | 'danger'
export type GlassAlertVariant = 'tinted' | 'solid'
export type GlassAlertSize = 'sm' | 'md' | 'lg'

export type GlassAlertProps = Omit<HTMLAttributes<HTMLDivElement>, 'children'> & {
  tone?: GlassAlertTone
  variant?: GlassAlertVariant
  size?: GlassAlertSize
  title?: ReactNode
  children?: ReactNode
  icon?: ReactNode | false
  action?: ReactNode
  closable?: boolean
  closeLabel?: string
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  live?: 'off' | 'polite' | 'assertive'
}

const alertIcons: Record<GlassAlertTone, string> = {
  info: 'i',
  success: '✓',
  warning: '!',
  danger: '×',
}

export const GlassAlert = forwardRef<HTMLDivElement, GlassAlertProps>(function GlassAlert({
  tone = 'info',
  variant = 'tinted',
  size = 'md',
  title,
  children,
  icon,
  action,
  closable = false,
  closeLabel = '关闭提示',
  open: controlledOpen,
  defaultOpen = true,
  onOpenChange,
  live = 'off',
  className,
  ...props
}, ref) {
  const isControlled = controlledOpen !== undefined
  const [internalOpen, setInternalOpen] = useState(defaultOpen)
  const isOpen = isControlled ? controlledOpen : internalOpen

  if (!isOpen) return null

  const close = () => {
    if (!isControlled) setInternalOpen(false)
    onOpenChange?.(false)
  }

  const liveProps = live === 'off'
    ? {}
    : {
        role: live === 'assertive' ? 'alert' : 'status',
        'aria-live': live,
        'aria-atomic': true as const,
      }

  return (
    <div
      {...props}
      {...liveProps}
      ref={ref}
      className={join(
        'gm-alert',
        `gm-alert-${tone}`,
        `gm-alert-${variant}`,
        `gm-alert-${size}`,
        className,
      )}
    >
      {icon !== false && (
        icon === undefined
          ? <span className="gm-alert-icon" aria-hidden="true">{alertIcons[tone]}</span>
          : <span className="gm-alert-icon">{icon}</span>
      )}
      <div className="gm-alert-content">
        {title !== undefined && title !== null && <div className="gm-alert-title">{title}</div>}
        {children !== undefined && children !== null && <div className="gm-alert-description">{children}</div>}
      </div>
      {action !== undefined && action !== null && <div className="gm-alert-action">{action}</div>}
      {closable && (
        <button type="button" className="gm-alert-close" aria-label={closeLabel} onClick={close}>
          <span aria-hidden="true">×</span>
        </button>
      )}
    </div>
  )
})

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

export type GlassEmptySize = 'sm' | 'md' | 'lg'
export type GlassEmptyVariant = 'plain' | 'contained'
export type GlassEmptyTone = 'neutral' | 'error'

export type GlassEmptyProps = Omit<HTMLAttributes<HTMLDivElement>, 'title'> & {
  title?: ReactNode
  description?: ReactNode
  icon?: ReactNode | false
  action?: ReactNode
  size?: GlassEmptySize
  variant?: GlassEmptyVariant
  tone?: GlassEmptyTone
}

export const GlassEmpty = forwardRef<HTMLDivElement, GlassEmptyProps>(function GlassEmpty({
  title,
  description,
  icon,
  action,
  size = 'md',
  variant = 'plain',
  tone = 'neutral',
  className,
  ...props
}, ref) {
  const resolvedTitle = title === undefined ? (tone === 'error' ? '加载失败' : '暂无数据') : title
  const defaultIcon = tone === 'error' ? '!' : '◇'

  return (
    <div
      {...props}
      ref={ref}
      className={join('gm-empty', `gm-empty-${size}`, `gm-empty-${variant}`, `gm-empty-${tone}`, className)}
    >
      {icon !== false && (
        icon === undefined
          ? <div className="gm-empty-icon" aria-hidden="true">{defaultIcon}</div>
          : <div className="gm-empty-icon">{icon}</div>
      )}
      <div className="gm-empty-content">
        {resolvedTitle !== null && <div className="gm-empty-title">{resolvedTitle}</div>}
        {description !== undefined && description !== null && <div className="gm-empty-description">{description}</div>}
      </div>
      {action !== undefined && action !== null && <div className="gm-empty-action">{action}</div>}
    </div>
  )
})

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
