'use client'

import {
  cloneElement,
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactElement,
  type ReactNode,
} from 'react'
import { createPortal } from 'react-dom'
import { computeFloatingPosition, join, type FloatingPlacement } from '../../utils/internal.js'
import { useGlass } from '../config-provider/index.js'

export type GlassPopoverProps = {
  content: ReactNode
  title?: ReactNode
  footer?: ReactNode
  children: ReactElement
  trigger?: 'click' | 'hover'
  placement?: FloatingPlacement
  arrow?: boolean
  maxWidth?: number | string
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  disabled?: boolean
  className?: string
  contentClassName?: string
}

export function GlassPopover({
  content,
  title,
  footer,
  children,
  trigger = 'click',
  placement = 'bottom-start',
  arrow = true,
  maxWidth,
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  disabled = false,
  className,
  contentClassName,
}: GlassPopoverProps) {
  const { theme, reduceTransparency, tokenStyle } = useGlass()
  const popoverId = `gm-popover-${useId()}`
  const titleId = `${popoverId}-title`
  const isControlled = controlledOpen !== undefined
  const [internalOpen, setInternalOpen] = useState(defaultOpen)
  const isOpen = isControlled ? controlledOpen : internalOpen

  const [position, setPosition] = useState({ top: 0, left: 0 })
  const triggerWrapRef = useRef<HTMLSpanElement>(null)
  const popoverRef = useRef<HTMLDivElement>(null)
  const openerRef = useRef<HTMLElement | null>(null)
  const hoverTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const clearHoverTimer = () => {
    if (hoverTimerRef.current !== null) {
      clearTimeout(hoverTimerRef.current)
      hoverTimerRef.current = null
    }
  }

  const setOpen = useCallback((next: boolean, restoreFocus = false) => {
    if (disabled && next) return
    if (next && typeof document !== 'undefined') {
      openerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
    }
    if (!isControlled) setInternalOpen(next)
    onOpenChange?.(next)
    if (!next && restoreFocus) {
      window.setTimeout(() => openerRef.current?.focus(), 0)
    }
  }, [disabled, isControlled, onOpenChange])

  const updatePosition = useCallback(() => {
    const rect = triggerWrapRef.current?.getBoundingClientRect()
    if (!rect) return
    const width = popoverRef.current?.offsetWidth || 260
    const height = popoverRef.current?.offsetHeight || 120
    const preferredSide = placement.startsWith('top') ? 'top' : 'bottom'
    const align = placement.endsWith('end') ? 'end' : 'start'
    const next = computeFloatingPosition(rect, width, height, {
      offset: 10,
      margin: 12,
      preferredSide,
      align,
    })
    setPosition({ top: next.top, left: next.left })
  }, [placement])

  useLayoutEffect(() => {
    if (!isOpen) return
    updatePosition()
  }, [isOpen, updatePosition])

  useEffect(() => {
    if (!isOpen) return
    const onMouseDown = (event: globalThis.MouseEvent) => {
      const target = event.target as Node
      if (!popoverRef.current?.contains(target) && !triggerWrapRef.current?.contains(target)) {
        setOpen(false)
      }
    }
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        setOpen(false, true)
      }
    }
    const onScrollOrResize = (event: Event) => {
      if (event.target instanceof Node && popoverRef.current?.contains(event.target)) return
      updatePosition()
    }
    document.addEventListener('mousedown', onMouseDown)
    document.addEventListener('keydown', onKeyDown)
    window.addEventListener('resize', onScrollOrResize)
    window.addEventListener('scroll', onScrollOrResize, true)
    return () => {
      document.removeEventListener('mousedown', onMouseDown)
      document.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('resize', onScrollOrResize)
      window.removeEventListener('scroll', onScrollOrResize, true)
    }
  }, [isOpen, setOpen, updatePosition])

  useEffect(() => () => clearHoverTimer(), [])

  const scheduleHoverClose = () => {
    clearHoverTimer()
    hoverTimerRef.current = setTimeout(() => setOpen(false), 120)
  }

  const onTriggerKeyDown = (event: KeyboardEvent<HTMLSpanElement>) => {
    if (event.key === 'Escape' && isOpen) {
      event.preventDefault()
      setOpen(false, true)
    }
  }

  const triggerElement = cloneElement(children, {
    'aria-haspopup': 'dialog',
    'aria-expanded': isOpen,
    'aria-controls': isOpen ? popoverId : undefined,
    'aria-disabled': disabled || undefined,
  } as Partial<unknown> & object)

  return (
    <>
      <span
        ref={triggerWrapRef}
        className={join('gm-popover-trigger', className)}
        onClick={trigger === 'click' ? () => setOpen(!isOpen) : undefined}
        onPointerEnter={trigger === 'hover' ? () => { clearHoverTimer(); setOpen(true) } : undefined}
        onPointerLeave={trigger === 'hover' ? scheduleHoverClose : undefined}
        onFocus={trigger === 'hover' ? () => { clearHoverTimer(); setOpen(true) } : undefined}
        onBlur={trigger === 'hover' ? (event) => {
          const related = event.relatedTarget as Node | null
          if (!popoverRef.current?.contains(related) && !triggerWrapRef.current?.contains(related)) {
            setOpen(false)
          }
        } : undefined}
        onKeyDown={onTriggerKeyDown}
      >
        {triggerElement}
      </span>
      {isOpen && typeof document !== 'undefined' && createPortal(
        <div
          ref={popoverRef}
          id={popoverId}
          role="dialog"
          aria-labelledby={title ? titleId : undefined}
          data-gm-theme={theme}
          data-gm-reduce-transparency={reduceTransparency || undefined}
          className={join(
            'gm-popover',
            'gm-glass-thick',
            `gm-theme-${theme}`,
            reduceTransparency && 'gm-reduce-transparency',
            arrow && 'gm-popover-has-arrow',
            contentClassName,
          )}
          style={{
            ...tokenStyle,
            position: 'fixed',
            top: position.top,
            left: position.left,
            ...(maxWidth !== undefined ? { maxWidth: typeof maxWidth === 'number' ? `${maxWidth}px` : maxWidth } : {}),
          }}
          onPointerEnter={trigger === 'hover' ? clearHoverTimer : undefined}
          onPointerLeave={trigger === 'hover' ? scheduleHoverClose : undefined}
        >
          {title !== undefined && title !== null && (
            <div id={titleId} className="gm-popover-title">{title}</div>
          )}
          <div className="gm-popover-body">{content}</div>
          {footer !== undefined && footer !== null && (
            <div className="gm-popover-footer">{footer}</div>
          )}
        </div>,
        document.body,
      )}
    </>
  )
}
