'use client'

import {
  Children,
  forwardRef,
  useEffect,
  useState,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
} from 'react'
import { join } from '../../utils/internal.js'

export type GlassAvatarSize = 'sm' | 'md' | 'lg' | number
export type GlassAvatarShape = 'circle' | 'square'
export type GlassAvatarStatus = 'online' | 'busy' | 'away' | 'offline'

export type GlassAvatarProps = HTMLAttributes<HTMLSpanElement> & {
  src?: string
  alt?: string
  name?: string
  fallback?: ReactNode
  size?: GlassAvatarSize
  shape?: GlassAvatarShape
  status?: GlassAvatarStatus
  statusLabel?: string
}

const defaultStatusLabels: Record<GlassAvatarStatus, string> = {
  online: '在线',
  busy: '忙碌',
  away: '离开',
  offline: '离线',
}

function getInitials(name?: string): string {
  if (!name) return '?'
  const trimmed = name.trim()
  if (!trimmed) return '?'
  const parts = trimmed.split(/\s+/).filter(Boolean)
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
  }
  return trimmed.slice(0, 2).toUpperCase()
}

const GlassAvatarBase = forwardRef<HTMLSpanElement, GlassAvatarProps>(function GlassAvatar({
  src,
  alt,
  name,
  fallback,
  size = 'md',
  shape = 'circle',
  status,
  statusLabel,
  className,
  style,
  ...props
}, ref) {
  const [imgError, setImgError] = useState(false)

  useEffect(() => {
    setImgError(false)
  }, [src])

  const showImage = Boolean(src && !imgError)
  const numericSize = typeof size === 'number' && Number.isFinite(size) && size > 0 ? size : undefined
  const sizeClass = typeof size === 'string' ? `gm-avatar-${size}` : undefined
  const resolvedAlt = alt ?? name ?? ''
  const resolvedStatusLabel = status ? (statusLabel ?? defaultStatusLabels[status]) : undefined

  const inlineStyle: CSSProperties = {
    ...style,
    ...(numericSize ? { width: numericSize, height: numericSize, fontSize: Math.max(11, Math.round(numericSize * 0.36)) } : {}),
  }

  return (
    <span
      {...props}
      ref={ref}
      className={join('gm-avatar', sizeClass, `gm-avatar-${shape}`, className)}
      style={inlineStyle}
      role={!showImage && (name || alt) ? 'img' : props.role}
      aria-label={!showImage ? (props['aria-label'] ?? name ?? alt) : props['aria-label']}
    >
      {showImage ? (
        <img
          src={src}
          alt={resolvedAlt}
          className="gm-avatar-img"
          onError={() => setImgError(true)}
        />
      ) : (
        <span className="gm-avatar-fallback" aria-hidden="true">
          {fallback ?? getInitials(name ?? alt)}
        </span>
      )}
      {status && (
        <span
          className={join('gm-avatar-status', `gm-avatar-status-${status}`)}
          title={resolvedStatusLabel}
          aria-label={resolvedStatusLabel}
        />
      )}
    </span>
  )
})

export type GlassAvatarGroupProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode
  max?: number
  size?: 'sm' | 'md' | 'lg'
}

export const GlassAvatarGroup = forwardRef<HTMLDivElement, GlassAvatarGroupProps>(function GlassAvatarGroup({
  children,
  max,
  size = 'md',
  className,
  ...props
}, ref) {
  const items = Children.toArray(children)
  const safeMax = max !== undefined && Number.isFinite(max) && max >= 0 ? Math.floor(max) : undefined
  const visible = safeMax !== undefined ? items.slice(0, safeMax) : items
  const overflow = safeMax !== undefined ? Math.max(0, items.length - safeMax) : 0

  return (
    <div
      {...props}
      ref={ref}
      className={join('gm-avatar-group', `gm-avatar-group-${size}`, className)}
      role={props.role ?? 'group'}
      aria-label={props['aria-label'] ?? '头像组'}
    >
      {visible}
      {overflow > 0 && (
        <span className={join('gm-avatar', `gm-avatar-${size}`, 'gm-avatar-circle', 'gm-avatar-overflow')} aria-label={`还有 ${overflow} 位成员`}>
          <span className="gm-avatar-fallback" aria-hidden="true">+{overflow}</span>
        </span>
      )}
    </div>
  )
})

export const GlassAvatar = Object.assign(GlassAvatarBase, {
  Group: GlassAvatarGroup,
})
