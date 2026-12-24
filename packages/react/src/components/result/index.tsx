'use client'

import { forwardRef, type HTMLAttributes, type ReactNode } from 'react'
import type { GlassVariant } from '../config-provider/index.js'
import { join } from '../../utils/internal.js'

export type GlassResultStatus = 'success' | 'info' | 'warning' | 'error' | '404' | '403' | '500'

export type GlassResultProps = Omit<HTMLAttributes<HTMLDivElement>, 'title'> & {
  status?: GlassResultStatus
  title: ReactNode
  subTitle?: ReactNode
  icon?: ReactNode | false
  extra?: ReactNode
  variant?: GlassVariant | 'plain'
  size?: 'sm' | 'md' | 'lg'
  children?: ReactNode
}

const statusToneMap: Record<GlassResultStatus, 'success' | 'info' | 'warning' | 'danger'> = {
  success: 'success',
  info: 'info',
  warning: 'warning',
  error: 'danger',
  '404': 'info',
  '403': 'warning',
  '500': 'danger',
}

const statusIconMap: Record<GlassResultStatus, string> = {
  success: '✓',
  info: 'i',
  warning: '!',
  error: '×',
  '404': '404',
  '403': '403',
  '500': '500',
}

export const GlassResult = forwardRef<HTMLDivElement, GlassResultProps>(function GlassResult({
  status = 'info',
  title,
  subTitle,
  icon,
  extra,
  variant = 'thick',
  size = 'md',
  children,
  className,
  ...props
}, ref) {
  const tone = statusToneMap[status]
  const isCodeStatus = status === '404' || status === '403' || status === '500'
  const surfaceClass = variant === 'plain' ? 'gm-result-plain' : `gm-glass-${variant}`

  return (
    <section
      {...props}
      ref={ref}
      className={join('gm-result', `gm-result-${size}`, `gm-feedback-${tone}`, surfaceClass, className)}
    >
      {icon !== false && (
        <div
          className={join('gm-result-icon', isCodeStatus && 'gm-result-icon-code')}
          aria-hidden="true"
        >
          {icon ?? statusIconMap[status]}
        </div>
      )}
      <h2 className="gm-result-title">{title}</h2>
      {subTitle && <p className="gm-result-subtitle">{subTitle}</p>}
      {extra && <div className="gm-result-extra">{extra}</div>}
      {children && <div className="gm-result-body">{children}</div>}
    </section>
  )
})
