'use client'

import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type ReactNode,
} from 'react'
import { createPortal } from 'react-dom'
import { useGlass } from '../config-provider/index.js'
import { computeFloatingPosition, getFocusable, join, lockBodyScroll } from '../../utils/internal.js'

export type GlassTourStep = {
  key: string
  title: string
  description: ReactNode
  target?: string
}

export type GlassTourProps = {
  open: boolean
  steps: GlassTourStep[]
  current?: number
  onChange?: (current: number) => void
  onClose?: () => void
  closeLabel?: string
  className?: string
}

export function GlassTour({
  open,
  steps,
  current: controlledCurrent,
  onChange,
  onClose,
  closeLabel = '关闭引导',
  className,
}: GlassTourProps) {
  const { theme, reduceTransparency } = useGlass()
  const titleId = `gm-tour-title-${useId()}`
  const cardRef = useRef<HTMLDivElement>(null)
  const openerRef = useRef<HTMLElement | null>(null)
  const [internalCurrent, setInternalCurrent] = useState(0)
  const [cardStyle, setCardStyle] = useState<CSSProperties | undefined>(undefined)

  const rawCurrent = controlledCurrent !== undefined ? controlledCurrent : internalCurrent
  const safeCurrent = steps.length > 0 ? Math.min(Math.max(0, rawCurrent), steps.length - 1) : 0
  const step = steps[safeCurrent]

  const update = (next: number) => {
    const clamped = Math.min(Math.max(0, next), Math.max(0, steps.length - 1))
    if (controlledCurrent === undefined) setInternalCurrent(clamped)
    onChange?.(clamped)
  }

  const updateCardPosition = useCallback(() => {
    if (!open || !step?.target || typeof document === 'undefined') {
      setCardStyle(undefined)
      return
    }
    const targetEl = document.querySelector(step.target) as HTMLElement | null
    if (!targetEl) {
      setCardStyle(undefined)
      return
    }
    const rect = targetEl.getBoundingClientRect()
    if (rect.width === 0 && rect.height === 0) {
      setCardStyle(undefined)
      return
    }
    const width = cardRef.current?.offsetWidth || Math.min(360, window.innerWidth - 32)
    const height = cardRef.current?.offsetHeight || 200
    const pos = computeFloatingPosition(rect, width, height, { offset: 14, margin: 16 })
    setCardStyle({ position: 'fixed', top: pos.top, left: pos.left, margin: 0 })
  }, [open, step?.target])

  useEffect(() => {
    if (!open) return
    openerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const timeout = window.setTimeout(() => {
      getFocusable(cardRef.current).at(0)?.focus()
    }, 0)
    const unlock = lockBodyScroll()
    return () => {
      window.clearTimeout(timeout)
      unlock()
      openerRef.current?.focus()
    }
  }, [open])

  useEffect(() => {
    if (!open || !step?.target) return
    const element = document.querySelector(step.target) as HTMLElement | null
    if (!element) return
    if (typeof element.scrollIntoView === 'function') {
      element.scrollIntoView({ block: 'nearest', inline: 'nearest' })
    }
    const previousOutline = element.style.outline
    const previousOutlineOffset = element.style.outlineOffset
    const previousZIndex = element.style.zIndex
    const previousPosition = element.style.position
    element.style.outline = '2px solid var(--gm-control-accent, #81e3df)'
    element.style.outlineOffset = '4px'
    element.style.zIndex = '10001'
    if (window.getComputedStyle(element).position === 'static') {
      element.style.position = 'relative'
    }
    return () => {
      element.style.outline = previousOutline
      element.style.outlineOffset = previousOutlineOffset
      element.style.zIndex = previousZIndex
      element.style.position = previousPosition
    }
  }, [open, safeCurrent, step?.target])

  useLayoutEffect(() => {
    if (!open) return
    updateCardPosition()
    window.addEventListener('resize', updateCardPosition)
    window.addEventListener('scroll', updateCardPosition, true)
    return () => {
      window.removeEventListener('resize', updateCardPosition)
      window.removeEventListener('scroll', updateCardPosition, true)
    }
  }, [open, updateCardPosition])

  if (!open || !step || typeof document === 'undefined') return null

  const total = steps.length

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') {
      event.preventDefault()
      event.stopPropagation()
      onClose?.()
      return
    }
    if (event.key !== 'Tab' || !cardRef.current) return
    const focusable = getFocusable(cardRef.current)
    if (focusable.length === 0) {
      event.preventDefault()
      return
    }
    const first = focusable[0]
    const last = focusable[focusable.length - 1]
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first.focus()
    }
  }

  return createPortal(
    <div
      className={join('gm-tour-overlay', `gm-theme-${theme}`, reduceTransparency && 'gm-reduce-transparency', className)}
      data-gm-theme={theme}
      data-gm-reduce-transparency={reduceTransparency || undefined}
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose?.()
      }}
    >
      <div
        ref={cardRef}
        className="gm-tour-card gm-glass-thick"
        style={cardStyle}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onKeyDown={onKeyDown}
      >
        <div className="gm-tour-header">
          <span className="gm-tour-step-count">{safeCurrent + 1} / {total}</span>
          <button type="button" className="gm-tour-close" aria-label={closeLabel} onClick={onClose}>
            <span aria-hidden="true">×</span>
          </button>
        </div>
        <h3 id={titleId} className="gm-tour-title">{step.title}</h3>
        <div className="gm-tour-description">{step.description}</div>
        <div className="gm-tour-footer">
          <button type="button" className="gm-tour-prev" disabled={safeCurrent === 0} onClick={() => update(safeCurrent - 1)}>
            上一步
          </button>
          {safeCurrent < total - 1 ? (
            <button type="button" className="gm-tour-next" onClick={() => update(safeCurrent + 1)}>
              下一步
            </button>
          ) : (
            <button type="button" className="gm-tour-next" onClick={onClose}>
              完成
            </button>
          )}
        </div>
      </div>
    </div>,
    document.body,
  )
}
