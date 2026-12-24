'use client'

import {
  createContext,
  useContext,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { createPortal } from 'react-dom'
import { useGlass } from '../config-provider/index.js'

export type GlassToastId = string
export type GlassToastTone = 'info' | 'success' | 'warning' | 'danger'
export type GlassToastPriority = 'polite' | 'assertive'
export type GlassToastPlacement = 'top-start' | 'top-center' | 'top-end' | 'bottom-start' | 'bottom-center' | 'bottom-end'

export type GlassToastInput = {
  id?: GlassToastId
  title: ReactNode
  description?: ReactNode
  tone?: GlassToastTone
  priority?: GlassToastPriority
  action?: ReactNode
  closable?: boolean
  closeLabel?: string
  duration?: number | null
  onOpenChange?: (open: boolean) => void
}

export type GlassToastUpdate = Partial<Omit<GlassToastInput, 'id'>>

export type GlassToastApi = {
  show: (toast: GlassToastInput) => GlassToastId
  update: (id: GlassToastId, patch: GlassToastUpdate) => void
  dismiss: (id: GlassToastId) => void
  dismissAll: () => void
}

export type GlassToastProviderProps = {
  children: ReactNode
  placement?: GlassToastPlacement
  maxVisible?: number
  duration?: number
  viewportLabel?: string
}

type ToastStatus = 'queued' | 'open' | 'closing'
type PauseReason = 'pointer' | 'focus' | 'document-hidden'

type NormalizedToast = {
  title: ReactNode
  description?: ReactNode
  tone: GlassToastTone
  priority: GlassToastPriority
  action?: ReactNode
  closable: boolean
  closeLabel: string
  onOpenChange?: (open: boolean) => void
}

type ToastRecord = NormalizedToast & {
  id: GlassToastId
  status: ToastStatus
  sequence: number
  origin: HTMLElement | null
  durationMs: number
  remaining: number
  startedAt: number | null
  pauseReasons: Set<PauseReason>
  timer: ReturnType<typeof setTimeout> | null
  exitTimer: ReturnType<typeof setTimeout> | null
  closeNotified: boolean
}

const EXIT_DURATION = 150
const DEFAULT_DURATION = 5000
const ToastContext = createContext<GlassToastApi | null>(null)
const toastIcons: Record<GlassToastTone, string> = {
  info: 'i',
  success: '✓',
  warning: '!',
  danger: '×',
}

function join(...names: Array<string | undefined | false>) {
  return names.filter(Boolean).join(' ')
}

function normalizeProviderDuration(value: number | undefined) {
  return value !== undefined && Number.isFinite(value) && value >= 0 ? value : DEFAULT_DURATION
}

function normalizeMaxVisible(value: number | undefined) {
  return value !== undefined && Number.isFinite(value) ? Math.max(1, Math.floor(value)) : 3
}

function normalizeToastDuration(value: number | null | undefined, fallback: number) {
  if (value === undefined) return fallback
  if (value === null || value === 0) return 0
  return Number.isFinite(value) && value > 0 ? value : fallback
}

function normalizeToast(input: GlassToastInput): NormalizedToast {
  return {
    title: input.title,
    description: input.description,
    tone: input.tone ?? 'info',
    priority: input.priority ?? 'polite',
    action: input.action,
    closable: input.closable ?? true,
    closeLabel: input.closeLabel ?? '关闭通知',
    onOpenChange: input.onOpenChange,
  }
}

function isUsableFocusTarget(element: HTMLElement | null): element is HTMLElement {
  if (!element?.isConnected || element.hidden || element.closest('[hidden],[aria-hidden="true"]')) return false
  if ('disabled' in element && Boolean((element as HTMLButtonElement).disabled)) return false
  return true
}

function getFocusable(container: HTMLElement | undefined) {
  if (!container) return undefined
  const selector = 'button,a[href],input,select,textarea,[tabindex]:not([tabindex="-1"]),[contenteditable="true"]'
  return Array.from(container.querySelectorAll<HTMLElement>(selector)).find(isUsableFocusTarget)
}

export function GlassToastProvider({
  children,
  placement = 'top-end',
  maxVisible,
  duration,
  viewportLabel = '通知',
}: GlassToastProviderProps) {
  const { theme, reduceTransparency } = useGlass()
  const instanceId = useId()
  const counterRef = useRef(0)
  const sequenceRef = useRef(0)
  const recordsRef = useRef<ToastRecord[]>([])
  const rootsRef = useRef(new Map<GlassToastId, HTMLDivElement>())
  const defaultDurationRef = useRef(normalizeProviderDuration(duration))
  const maxVisibleRef = useRef(normalizeMaxVisible(maxVisible))
  const activeRef = useRef(true)
  const [, render] = useState(0)
  const [portalMounted, setPortalMounted] = useState(false)

  defaultDurationRef.current = normalizeProviderDuration(duration)
  maxVisibleRef.current = normalizeMaxVisible(maxVisible)

  function commit() {
    if (activeRef.current) render((value) => value + 1)
  }

  function clearTimer(record: ToastRecord) {
    if (record.timer !== null) clearTimeout(record.timer)
    record.timer = null
  }

  function schedule(record: ToastRecord) {
    clearTimer(record)
    if (record.status !== 'open' || record.durationMs === 0 || record.pauseReasons.size > 0) {
      record.startedAt = null
      return
    }
    record.startedAt = Date.now()
    record.timer = setTimeout(() => {
      record.timer = null
      record.startedAt = null
      record.remaining = 0
      beginDismiss(record)
    }, Math.max(0, record.remaining))
  }

  function pause(record: ToastRecord, reason: PauseReason) {
    if (record.status !== 'open' || record.pauseReasons.has(reason)) return
    if (record.pauseReasons.size === 0 && record.startedAt !== null) {
      record.remaining = Math.max(0, record.remaining - (Date.now() - record.startedAt))
      record.startedAt = null
      clearTimer(record)
    }
    record.pauseReasons.add(reason)
  }

  function resume(record: ToastRecord, reason: PauseReason) {
    if (!record.pauseReasons.delete(reason) || record.status !== 'open') return
    if (record.pauseReasons.size === 0) schedule(record)
  }

  function promote() {
    let occupied = recordsRef.current.filter((record) => record.status !== 'queued').length
    let changed = false
    for (const record of recordsRef.current) {
      if (occupied >= maxVisibleRef.current) break
      if (record.status !== 'queued') continue
      record.status = 'open'
      record.pauseReasons = new Set(document.hidden ? ['document-hidden'] : [])
      record.startedAt = null
      schedule(record)
      occupied += 1
      changed = true
    }
    if (changed) commit()
  }

  function restoreFocus(record: ToastRecord) {
    const active = document.activeElement
    const root = rootsRef.current.get(record.id)
    if (!(active instanceof HTMLElement) || !root?.contains(active)) return
    if (isUsableFocusTarget(record.origin)) {
      record.origin.focus()
      return
    }
    const openRecords = recordsRef.current.filter((candidate) => candidate.status === 'open')
    const next = openRecords.find((candidate) => candidate.sequence > record.sequence)
    const previous = [...openRecords].reverse().find((candidate) => candidate.sequence < record.sequence)
    getFocusable(rootsRef.current.get(next?.id ?? ''))?.focus()
    if (document.activeElement === active) getFocusable(rootsRef.current.get(previous?.id ?? ''))?.focus()
  }

  function removeRecord(record: ToastRecord, shouldPromote: boolean) {
    clearTimer(record)
    if (record.exitTimer !== null) clearTimeout(record.exitTimer)
    record.exitTimer = null
    recordsRef.current = recordsRef.current.filter((candidate) => candidate !== record)
    rootsRef.current.delete(record.id)
    commit()
    if (shouldPromote) promote()
  }

  function notifyClosed(record: ToastRecord) {
    if (record.closeNotified) return
    record.closeNotified = true
    record.onOpenChange?.(false)
  }

  function beginDismiss(record: ToastRecord, shouldPromote = true) {
    if (record.status === 'queued') {
      notifyClosed(record)
      removeRecord(record, shouldPromote)
      return
    }
    if (record.status === 'closing') return
    clearTimer(record)
    record.startedAt = null
    record.status = 'closing'
    notifyClosed(record)
    restoreFocus(record)
    record.exitTimer = setTimeout(() => removeRecord(record, shouldPromote), EXIT_DURATION)
    commit()
  }

  function resetDuration(record: ToastRecord, value: number | null | undefined) {
    clearTimer(record)
    record.durationMs = normalizeToastDuration(value, defaultDurationRef.current)
    record.remaining = record.durationMs
    record.startedAt = null
    schedule(record)
  }

  function applyFullInput(record: ToastRecord, input: GlassToastInput) {
    Object.assign(record, normalizeToast(input))
    resetDuration(record, input.duration)
  }

  function show(input: GlassToastInput) {
    const id = input.id ?? `${instanceId}-${++counterRef.current}`
    const existing = recordsRef.current.find((record) => record.id === id)
    if (existing) {
      if (existing.status === 'closing') {
        if (existing.exitTimer !== null) clearTimeout(existing.exitTimer)
        existing.exitTimer = null
        existing.status = 'open'
        existing.closeNotified = false
        if (document.hidden) existing.pauseReasons.add('document-hidden')
        else existing.pauseReasons.delete('document-hidden')
      }
      applyFullInput(existing, input)
      commit()
      return id
    }

    const durationMs = normalizeToastDuration(input.duration, defaultDurationRef.current)
    const record: ToastRecord = {
      id,
      ...normalizeToast(input),
      status: 'queued',
      sequence: ++sequenceRef.current,
      origin: document.activeElement instanceof HTMLElement ? document.activeElement : null,
      durationMs,
      remaining: durationMs,
      startedAt: null,
      pauseReasons: new Set(),
      timer: null,
      exitTimer: null,
      closeNotified: false,
    }
    recordsRef.current = [...recordsRef.current, record]
    promote()
    commit()
    return id
  }

  function update(id: GlassToastId, patch: GlassToastUpdate) {
    const record = recordsRef.current.find((candidate) => candidate.id === id)
    if (!record) return
    const { duration: nextDuration, ...contentPatch } = patch
    for (const [key, value] of Object.entries(contentPatch)) {
      if (value !== undefined) Object.assign(record, { [key]: value })
    }
    if (Object.prototype.hasOwnProperty.call(patch, 'duration')) resetDuration(record, nextDuration)
    commit()
  }

  function dismiss(id: GlassToastId) {
    const record = recordsRef.current.find((candidate) => candidate.id === id)
    if (record) beginDismiss(record)
  }

  function dismissAll() {
    const records = recordsRef.current
    for (const record of [...records]) {
      if (record.status === 'queued') beginDismiss(record, false)
    }
    for (const record of [...recordsRef.current]) {
      if (record.status === 'open') beginDismiss(record, false)
    }
  }

  const api = useMemo<GlassToastApi>(() => ({ show, update, dismiss, dismissAll }), [])

  useEffect(() => {
    activeRef.current = true
    setPortalMounted(true)
    const onVisibilityChange = () => {
      for (const record of recordsRef.current) {
        if (document.hidden) pause(record, 'document-hidden')
        else resume(record, 'document-hidden')
      }
    }
    document.addEventListener('visibilitychange', onVisibilityChange)
    onVisibilityChange()
    for (const record of recordsRef.current) schedule(record)
    return () => {
      activeRef.current = false
      setPortalMounted(false)
      document.removeEventListener('visibilitychange', onVisibilityChange)
      for (const record of recordsRef.current) {
        clearTimer(record)
        if (record.exitTimer !== null) clearTimeout(record.exitTimer)
        record.exitTimer = null
      }
    }
  }, [])

  useEffect(() => {
    promote()
  }, [maxVisibleRef.current])

  const visibleRecords = recordsRef.current.filter((record) => record.status !== 'queued')
  const portal = portalMounted && typeof document !== 'undefined'
    ? createPortal(
        <div
          className={join('gm-toast-portal', `gm-theme-${theme}`, reduceTransparency && 'gm-reduce-transparency')}
          data-gm-theme={theme}
          data-gm-reduce-transparency={reduceTransparency || undefined}
        >
          <div className={join('gm-toast-viewport', `gm-toast-viewport-${placement}`)} role="region" aria-label={viewportLabel}>
            {visibleRecords.map((record) => {
              const isClosing = record.status === 'closing'
              return (
                <div
                  key={record.id}
                  ref={(node) => {
                    if (node) rootsRef.current.set(record.id, node)
                    else rootsRef.current.delete(record.id)
                  }}
                  className={join('gm-toast', `gm-toast-${record.tone}`, isClosing ? 'gm-toast-closing' : 'gm-toast-open')}
                  data-toast-id={record.id}
                  role={isClosing ? undefined : record.priority === 'assertive' ? 'alert' : 'status'}
                  aria-live={isClosing ? undefined : record.priority}
                  aria-atomic={isClosing ? undefined : true}
                  aria-hidden={isClosing || undefined}
                  onPointerEnter={() => pause(record, 'pointer')}
                  onPointerLeave={() => resume(record, 'pointer')}
                  onFocusCapture={() => pause(record, 'focus')}
                  onBlurCapture={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) resume(record, 'focus')
                  }}
                  onKeyDown={(event) => {
                    if (event.key !== 'Escape') return
                    event.preventDefault()
                    event.stopPropagation()
                    beginDismiss(record)
                  }}
                >
                  <span className="gm-toast-icon" aria-hidden="true">{toastIcons[record.tone]}</span>
                  <div className="gm-toast-content">
                    <div className="gm-toast-title">{record.title}</div>
                    {record.description !== undefined && record.description !== null && <div className="gm-toast-description">{record.description}</div>}
                  </div>
                  {record.action !== undefined && record.action !== null && <div className="gm-toast-action">{record.action}</div>}
                  {record.closable && (
                    <button type="button" className="gm-toast-close" aria-label={record.closeLabel} disabled={isClosing} onClick={() => beginDismiss(record)}>×</button>
                  )}
                </div>
              )
            })}
          </div>
        </div>,
        document.body,
      )
    : null

  return <ToastContext.Provider value={api}>{children}{portal}</ToastContext.Provider>
}

export function useGlassToast() {
  const context = useContext(ToastContext)
  if (!context) throw new Error('useGlassToast must be used within GlassToastProvider')
  return context
}
