'use client'

import {
  cloneElement,
  useId,
  useState,
  type FocusEvent,
  type KeyboardEvent,
  type ReactElement,
  type ReactNode,
} from 'react'
import { join } from '../../utils/internal.js'

export type GlassTooltipPlacement = 'top' | 'bottom' | 'left' | 'right'

export type GlassTooltipProps = {
  content: ReactNode
  children: ReactElement<{
    'aria-describedby'?: string
    onKeyDown?: (event: KeyboardEvent<HTMLElement>) => void
    onBlur?: (event: FocusEvent<HTMLElement>) => void
  }>
  placement?: GlassTooltipPlacement
  className?: string
}

export function GlassTooltip({ content, children, placement = 'top', className }: GlassTooltipProps) {
  const id = `gm-tooltip-${useId()}`
  const [dismissed, setDismissed] = useState(false)
  const childDescribedBy = children.props['aria-describedby']

  const trigger = cloneElement(children, {
    'aria-describedby': [childDescribedBy, id].filter(Boolean).join(' '),
    onKeyDown: (event: KeyboardEvent<HTMLElement>) => {
      if (event.key === 'Escape') {
        setDismissed(true)
      }
      children.props.onKeyDown?.(event)
    },
    onBlur: (event: FocusEvent<HTMLElement>) => {
      setDismissed(false)
      children.props.onBlur?.(event)
    },
  })

  return (
    <span
      className={join('gm-tooltip-wrap', dismissed && 'gm-tooltip-dismissed')}
      onPointerLeave={() => setDismissed(false)}
      onPointerEnter={() => setDismissed(false)}
    >
      {trigger}
      <span
        id={id}
        role="tooltip"
        className={join('gm-tooltip', `gm-tooltip-${placement}`, 'gm-glass-thick', className)}
      >
        {content}
      </span>
    </span>
  )
}
