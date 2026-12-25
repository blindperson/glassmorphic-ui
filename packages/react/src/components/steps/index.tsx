'use client'

import { forwardRef, useId, type ReactNode } from 'react'
import { join } from '../../utils/internal.js'

export type GlassStep = {
  key: string
  title: ReactNode
  subTitle?: ReactNode
  description?: ReactNode
  icon?: ReactNode
  status?: 'wait' | 'process' | 'finish' | 'error'
  disabled?: boolean
}

export type GlassStepsProps = {
  items: GlassStep[]
  current?: number
  direction?: 'horizontal' | 'vertical'
  size?: 'sm' | 'md' | 'lg'
  variant?: 'default' | 'dot'
  /** Optional active-step completion percentage badge (0–100) */
  percent?: number
  ariaLabel?: string
  onChange?: (index: number) => void
  className?: string
}

export const GlassSteps = forwardRef<HTMLOListElement, GlassStepsProps>(function GlassSteps({
  items,
  current = 0,
  direction = 'horizontal',
  size = 'md',
  variant = 'default',
  percent,
  ariaLabel = '步骤条',
  onChange,
  className,
}, ref) {
  const baseId = `gm-steps-${useId()}`
  const safeCurrent = Math.max(0, Math.min(current, items.length))
  const safePercent = percent !== undefined && Number.isFinite(percent)
    ? Math.min(100, Math.max(0, Math.round(percent)))
    : undefined

  return (
    <ol
      ref={ref}
      className={join(
        'gm-steps',
        `gm-steps-${direction}`,
        `gm-steps-${size}`,
        variant === 'dot' && 'gm-steps-dot',
        onChange && 'gm-steps-interactive',
        className,
      )}
      aria-label={ariaLabel}
    >
      {items.map((item, index) => {
        const derivedStatus = item.status ?? (index < safeCurrent ? 'finish' : index === safeCurrent ? 'process' : 'wait')
        const isLast = index === items.length - 1
        const stepId = `${baseId}-step-${index}`
        const isClickable = Boolean(onChange && !item.disabled)

        const inner = (
          <>
            <span className="gm-step-icon">
              {variant === 'dot' ? (
                <span className="gm-step-dot-core" aria-hidden="true" />
              ) : item.icon ? (
                <span aria-hidden="true">{item.icon}</span>
              ) : derivedStatus === 'finish' ? (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              ) : derivedStatus === 'error' ? (
                <span aria-hidden="true">×</span>
              ) : (
                <span aria-hidden="true">{index + 1}</span>
              )}
            </span>
            <span className="gm-step-content">
              <span className="gm-step-head">
                <span id={stepId} className="gm-step-title">{item.title}</span>
                {item.subTitle && <span className="gm-step-subtitle">{item.subTitle}</span>}
                {derivedStatus === 'process' && safePercent !== undefined && (
                  <span className="gm-step-percent">{safePercent}%</span>
                )}
              </span>
              {item.description && <span className="gm-step-description">{item.description}</span>}
            </span>
          </>
        )

        return (
          <li
            key={item.key}
            className={join('gm-step', `gm-step-${derivedStatus}`, item.disabled && 'gm-step-disabled')}
            aria-current={derivedStatus === 'process' ? 'step' : undefined}
          >
            {isClickable ? (
              <button
                type="button"
                className="gm-step-trigger"
                disabled={item.disabled}
                onClick={() => onChange?.(index)}
              >
                {inner}
              </button>
            ) : (
              <div className="gm-step-trigger">{inner}</div>
            )}
            {!isLast && <div className="gm-step-connector" aria-hidden="true" />}
          </li>
        )
      })}
    </ol>
  )
})
