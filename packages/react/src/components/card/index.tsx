'use client'

import { forwardRef, type HTMLAttributes } from 'react'
import { join } from '../../utils/internal.js'
import type { GlassVariant } from '../config-provider/index.js'

export type GlassCardProps = HTMLAttributes<HTMLDivElement> & {
  variant?: GlassVariant
  interactive?: boolean
  edgeHighlight?: boolean
  size?: 'sm' | 'md' | 'lg'
  radius?: 'sm' | 'md' | 'lg' | 'xl'
}

export const GlassCard = forwardRef<HTMLDivElement, GlassCardProps>(function GlassCard({
  variant = 'regular',
  interactive = false,
  edgeHighlight = true,
  size = 'md',
  radius = 'lg',
  className,
  children,
  ...props
}, ref) {
  return (
    <div
      {...props}
      ref={ref}
      className={join(
        `gm-glass-${variant}`,
        'gm-card',
        `gm-card-size-${size}`,
        `gm-card-radius-${radius}`,
        interactive && 'gm-card-interactive',
        edgeHighlight ? 'gm-card-edge' : 'gm-card-no-edge',
        className,
      )}
    >
      {children}
    </div>
  )
})
