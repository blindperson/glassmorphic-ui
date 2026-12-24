'use client'

import { forwardRef, type ElementType, type HTMLAttributes } from 'react'
import { join } from '../../utils/internal.js'

export type GlassTextVariant = 'display' | 'title' | 'heading' | 'body' | 'label' | 'caption'
export type GlassTextTone = 'default' | 'muted' | 'accent' | 'success' | 'danger'
export type GlassTextEffect = 'none' | 'gradient' | 'glow' | 'shimmer'

export type GlassTextProps = HTMLAttributes<HTMLElement> & {
  as?: ElementType
  variant?: GlassTextVariant
  tone?: GlassTextTone
  effect?: GlassTextEffect
}

export const GlassText = forwardRef<HTMLElement, GlassTextProps>(function GlassText({
  as: Component = 'span',
  variant = 'body',
  tone = 'default',
  effect = 'none',
  className,
  children,
  ...props
}, ref) {
  return (
    <Component
      {...props}
      ref={ref}
      className={join('gm-text', `gm-text-${variant}`, `gm-text-${tone}`, effect !== 'none' && `gm-text-effect-${effect}`, className)}
    >
      {children}
    </Component>
  )
})
