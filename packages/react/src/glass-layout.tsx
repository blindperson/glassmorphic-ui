import { forwardRef, type HTMLAttributes, type ReactNode } from 'react'
import { join } from './internal.js'

export type GlassSpaceProps = HTMLAttributes<HTMLDivElement> & {
  direction?: 'horizontal' | 'vertical'
  size?: 'sm' | 'md' | 'lg'
  align?: 'start' | 'center' | 'end' | 'baseline' | 'stretch'
  wrap?: boolean
}

export const GlassSpace = forwardRef<HTMLDivElement, GlassSpaceProps>(function GlassSpace({
  direction = 'horizontal',
  size = 'md',
  align,
  wrap = true,
  className,
  ...props
}, ref) {
  const resolvedAlign = align ?? (direction === 'horizontal' ? 'center' : 'stretch')

  return (
    <div
      {...props}
      ref={ref}
      className={join(
        'gm-space',
        `gm-space-${direction}`,
        `gm-space-${size}`,
        `gm-space-align-${resolvedAlign}`,
        wrap && direction === 'horizontal' ? 'gm-space-wrap' : 'gm-space-nowrap',
        className,
      )}
    />
  )
})

type GlassDividerBaseProps = Omit<HTMLAttributes<HTMLElement>, 'children'> & {
  spacing?: 'sm' | 'md' | 'lg'
}

type GlassHorizontalDividerProps = GlassDividerBaseProps & {
  orientation?: 'horizontal'
  label?: ReactNode
  labelPosition?: 'start' | 'center' | 'end'
}

type GlassVerticalDividerProps = GlassDividerBaseProps & {
  orientation: 'vertical'
  label?: never
  labelPosition?: never
}

export type GlassDividerProps = GlassHorizontalDividerProps | GlassVerticalDividerProps

export const GlassDivider = forwardRef<HTMLElement, GlassDividerProps>(function GlassDivider({
  orientation = 'horizontal',
  spacing = 'md',
  label,
  labelPosition = 'center',
  className,
  ...props
}, ref) {
  if (orientation === 'vertical') {
    return (
      <div
        {...props}
        ref={ref as React.Ref<HTMLDivElement>}
        role="separator"
        aria-orientation="vertical"
        className={join('gm-divider', 'gm-divider-vertical', `gm-divider-spacing-${spacing}`, className)}
      />
    )
  }

  const horizontalClassName = join(
    'gm-divider',
    'gm-divider-horizontal',
    `gm-divider-spacing-${spacing}`,
    className,
  )

  if (label === undefined || label === null) {
    return (
      <hr
        {...props}
        ref={ref as React.Ref<HTMLHRElement>}
        aria-orientation="horizontal"
        className={horizontalClassName}
      />
    )
  }

  return (
    <div
      {...props}
      ref={ref as React.Ref<HTMLDivElement>}
      role="separator"
      aria-orientation="horizontal"
      className={join(horizontalClassName, 'gm-divider-with-label', `gm-divider-label-${labelPosition}`)}
    >
      <span className="gm-divider-line" aria-hidden="true" />
      <span className="gm-divider-label-text">{label}</span>
      <span className="gm-divider-line" aria-hidden="true" />
    </div>
  )
})
