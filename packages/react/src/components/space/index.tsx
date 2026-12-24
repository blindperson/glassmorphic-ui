'use client'

import { forwardRef, type HTMLAttributes } from 'react'
import { join } from '../../utils/internal.js'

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
