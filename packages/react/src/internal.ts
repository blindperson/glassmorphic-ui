import type { MutableRefObject, Ref } from 'react'

export function join(...names: Array<string | undefined | false | null>) {
  return names.filter(Boolean).join(' ')
}

export function mergeRefs<T>(...refs: Array<Ref<T> | undefined>) {
  return (value: T | null) => {
    for (const ref of refs) {
      if (!ref) continue
      if (typeof ref === 'function') {
        ref(value)
      } else {
        ;(ref as MutableRefObject<T | null>).current = value
      }
    }
  }
}

export function getFocusable(container: HTMLElement | null): HTMLElement[] {
  if (!container) return []
  return Array.from(
    container.querySelectorAll<HTMLElement>(
      'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
    ),
  ).filter((element) => !element.hasAttribute('hidden') && !element.closest('[hidden],[aria-hidden="true"]'))
}

let scrollLockCount = 0
let previousBodyOverflow = ''

export function lockBodyScroll() {
  if (typeof document === 'undefined') return () => {}
  if (scrollLockCount === 0) {
    previousBodyOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
  }
  scrollLockCount += 1
  let unlocked = false
  return () => {
    if (unlocked) return
    unlocked = true
    scrollLockCount = Math.max(0, scrollLockCount - 1)
    if (scrollLockCount === 0) {
      document.body.style.overflow = previousBodyOverflow
    }
  }
}

export type FloatingPlacement = 'bottom-start' | 'bottom-end' | 'top-start' | 'top-end'

export function computeFloatingPosition(
  triggerRect: DOMRect,
  floatingWidth: number,
  floatingHeight: number,
  options?: {
    offset?: number
    margin?: number
    preferredSide?: 'bottom' | 'top'
    align?: 'start' | 'end'
  },
) {
  const offset = options?.offset ?? 8
  const margin = options?.margin ?? 12
  const preferredSide = options?.preferredSide ?? 'bottom'
  const align = options?.align ?? 'start'
  const viewportWidth = typeof window !== 'undefined' ? window.innerWidth : 1024
  const viewportHeight = typeof window !== 'undefined' ? window.innerHeight : 768

  const spaceBelow = viewportHeight - triggerRect.bottom - margin
  const spaceAbove = triggerRect.top - margin

  let side: 'bottom' | 'top' = preferredSide
  if (preferredSide === 'bottom' && spaceBelow < floatingHeight + offset && spaceAbove > spaceBelow) {
    side = 'top'
  } else if (preferredSide === 'top' && spaceAbove < floatingHeight + offset && spaceBelow > spaceAbove) {
    side = 'bottom'
  }

  let top = side === 'bottom'
    ? triggerRect.bottom + offset
    : triggerRect.top - floatingHeight - offset
  top = Math.max(margin, Math.min(top, Math.max(margin, viewportHeight - floatingHeight - margin)))

  let left = align === 'end'
    ? triggerRect.right - floatingWidth
    : triggerRect.left
  left = Math.max(margin, Math.min(left, Math.max(margin, viewportWidth - floatingWidth - margin)))

  return { top, left, side }
}
