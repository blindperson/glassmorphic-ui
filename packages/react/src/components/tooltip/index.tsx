'use client'

import {
  cloneElement,
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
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
  /** Hover open delay in milliseconds (keyboard focus opens immediately) */
  delay?: number
  arrow?: boolean
  maxWidth?: number | string
  disabled?: boolean
  className?: string
}

export function GlassTooltip({
  content,
  children,
  placement = 'top',
  delay = 0,
  arrow = true,
  maxWidth,
  disabled = false,
  className,
}: GlassTooltipProps) {
  const id = `gm-tooltip-${useId()}`
  const [dismissed, setDismissed] = useState(false)
  const [hoverReady, setHoverReady] = useState(delay <= 0)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const childDescribedBy = children.props['aria-describedby']

  useEffect(() => () => {
    if (timerRef.current !== null) clearTimeout(timerRef.current)
  }, [])

  if (disabled) return children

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

  const handleEnter = () => {
    setDismissed(false)
    if (delay <= 0) {
      setHoverReady(true)
      return
    }
    if (timerRef.current !== null) clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => setHoverReady(true), delay)
  }

  const handleLeave = () => {
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current)
      timerRef.current = null
    }
    setDismissed(false)
    if (delay > 0) setHoverReady(false)
  }

  const tooltipStyle: CSSProperties | undefined = maxWidth !== undefined
    ? { maxWidth: typeof maxWidth === 'number' ? `${maxWidth}px` : maxWidth }
    : undefined

  return (
    <span
      className={join(
        'gm-tooltip-wrap',
        dismissed && 'gm-tooltip-dismissed',
        delay > 0 && !hoverReady && 'gm-tooltip-delayed',
      )}
      onPointerLeave={handleLeave}
      onPointerEnter={handleEnter}
    >
      {trigger}
      <span
        id={id}
        role="tooltip"
        style={tooltipStyle}
        className={join(
          'gm-tooltip',
          `gm-tooltip-${placement}`,
          arrow && 'gm-tooltip-has-arrow',
          'gm-glass-thick',
          className,
        )}
      >
        {content}
      </span>
    </span>
  )
}
