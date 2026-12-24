'use client'

import { forwardRef, useEffect, useState, type HTMLAttributes, type ReactNode } from 'react'
import { join } from '../../utils/internal.js'

export type GlassSpinSize = 'sm' | 'md' | 'lg'
export type GlassSpinTone = 'accent' | 'neutral'

export type GlassSpinProps = HTMLAttributes<HTMLDivElement> & {
  spinning?: boolean
  size?: GlassSpinSize
  tone?: GlassSpinTone
  tip?: ReactNode
  delay?: number
  children?: ReactNode
}

export const GlassSpin = forwardRef<HTMLDivElement, GlassSpinProps>(function GlassSpin({
  spinning = true,
  size = 'md',
  tone = 'accent',
  tip,
  delay = 0,
  children,
  className,
  ...props
}, ref) {
  const [visible, setVisible] = useState(spinning && delay <= 0)

  useEffect(() => {
    if (!spinning) {
      setVisible(false)
      return
    }
    if (delay <= 0) {
      setVisible(true)
      return
    }
    const timer = window.setTimeout(() => setVisible(true), delay)
    return () => window.clearTimeout(timer)
  }, [spinning, delay])

  const indicator = (
    <span
      className={join('gm-spin-indicator', `gm-spin-${size}`, `gm-spin-${tone}`)}
      role="status"
      aria-live="polite"
      aria-label={typeof tip === 'string' ? tip : '加载中'}
    >
      <span className="gm-spin-ring" aria-hidden="true" />
      {tip && <span className="gm-spin-tip">{tip}</span>}
    </span>
  )

  if (children === undefined) {
    if (!visible) return null
    return (
      <div {...props} ref={ref} className={join('gm-spin', 'gm-spin-standalone', className)}>
        {indicator}
      </div>
    )
  }

  return (
    <div
      {...props}
      ref={ref}
      className={join('gm-spin-container', visible && 'gm-spin-active', className)}
      aria-busy={visible || undefined}
    >
      <div className={join('gm-spin-content', visible && 'gm-spin-content-blur')}>
        {children}
      </div>
      {visible && (
        <div className="gm-spin-overlay">
          {indicator}
        </div>
      )}
    </div>
  )
})
