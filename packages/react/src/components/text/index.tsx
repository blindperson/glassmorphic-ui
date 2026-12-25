'use client'

import { forwardRef, useEffect, useRef, useState, type CSSProperties, type ElementType, type HTMLAttributes } from 'react'
import { join } from '../../utils/internal.js'

export type GlassTextVariant = 'display' | 'title' | 'heading' | 'body' | 'label' | 'caption'
export type GlassTextTone = 'default' | 'muted' | 'accent' | 'success' | 'danger'
export type GlassTextEffect = 'none' | 'gradient' | 'glow' | 'shimmer'

export type GlassTextProps = HTMLAttributes<HTMLElement> & {
  as?: ElementType
  variant?: GlassTextVariant
  tone?: GlassTextTone
  effect?: GlassTextEffect
  /** Single-line ellipsis (true) or multi-line clamp ({ rows }) */
  ellipsis?: boolean | { rows?: number }
  /** Adds an accessible inline copy button */
  copyable?: boolean | { text?: string; onCopy?: () => void }
  code?: boolean
  mark?: boolean
  delete?: boolean
  underline?: boolean
  strong?: boolean
}

export const GlassText = forwardRef<HTMLElement, GlassTextProps>(function GlassText({
  as: Component = 'span',
  variant = 'body',
  tone = 'default',
  effect = 'none',
  ellipsis = false,
  copyable = false,
  code = false,
  mark = false,
  delete: del = false,
  underline = false,
  strong = false,
  className,
  style,
  children,
  ...props
}, ref) {
  const [copied, setCopied] = useState(false)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => () => {
    if (timerRef.current !== null) clearTimeout(timerRef.current)
  }, [])

  const rows = typeof ellipsis === 'object' ? (ellipsis.rows ?? 1) : ellipsis ? 1 : 0
  const isSingleEllipsis = rows === 1
  const isMultiEllipsis = rows > 1

  const mergedStyle: CSSProperties | undefined = isMultiEllipsis
    ? { ...style, WebkitLineClamp: rows }
    : style

  const handleCopy = async () => {
    const customText = typeof copyable === 'object' ? copyable.text : undefined
    const fallbackText = typeof children === 'string' || typeof children === 'number' ? String(children) : ''
    const textToCopy = customText ?? fallbackText
    try {
      await navigator.clipboard?.writeText(textToCopy)
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
    setCopied(true)
    if (typeof copyable === 'object') copyable.onCopy?.()
    if (timerRef.current !== null) clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => setCopied(false), 1800)
  }

  let content = children
  if (code) content = <code className="gm-text-code">{content}</code>
  if (mark) content = <mark className="gm-text-mark">{content}</mark>
  if (del) content = <del>{content}</del>
  if (underline) content = <u>{content}</u>
  if (strong) content = <strong>{content}</strong>

  return (
    <Component
      {...props}
      ref={ref}
      style={mergedStyle}
      className={join(
        'gm-text',
        `gm-text-${variant}`,
        `gm-text-${tone}`,
        effect !== 'none' && `gm-text-effect-${effect}`,
        isSingleEllipsis && 'gm-text-ellipsis',
        isMultiEllipsis && 'gm-text-ellipsis-multi',
        Boolean(copyable) && 'gm-text-copyable',
        className,
      )}
    >
      {content}
      {copyable && (
        <button
          type="button"
          className={join('gm-text-copy-btn', copied && 'gm-text-copy-done')}
          aria-label={copied ? '已复制' : '复制文本'}
          onClick={() => { void handleCopy() }}
        >
          <span aria-hidden="true">{copied ? '✓' : '⧉'}</span>
        </button>
      )}
    </Component>
  )
})
