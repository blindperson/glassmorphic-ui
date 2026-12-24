'use client'

import { forwardRef, type OlHTMLAttributes, type ReactNode } from 'react'
import { join } from '../../utils/internal.js'

export type GlassTimelineTone = 'neutral' | 'accent' | 'success' | 'warning' | 'danger'

export type GlassTimelineItem = {
  key: string
  title: ReactNode
  description?: ReactNode
  time?: ReactNode
  tone?: GlassTimelineTone
  dot?: ReactNode
}

export type GlassTimelineProps = OlHTMLAttributes<HTMLOListElement> & {
  items: GlassTimelineItem[]
  mode?: 'left' | 'alternate'
  compact?: boolean
  pending?: ReactNode
}

export const GlassTimeline = forwardRef<HTMLOListElement, GlassTimelineProps>(function GlassTimeline({
  items,
  mode = 'left',
  compact = false,
  pending,
  className,
  ...props
}, ref) {
  return (
    <ol
      {...props}
      ref={ref}
      className={join('gm-timeline', `gm-timeline-${mode}`, compact && 'gm-timeline-compact', className)}
    >
      {items.map((item, index) => {
        const tone = item.tone ?? 'accent'
        const sideClass = mode === 'alternate' ? (index % 2 === 0 ? 'gm-timeline-item-left' : 'gm-timeline-item-right') : undefined
        return (
          <li key={item.key} className={join('gm-timeline-item', sideClass)}>
            <span className="gm-timeline-rail" aria-hidden="true">
              <span className={join('gm-timeline-dot', `gm-timeline-dot-${tone}`, Boolean(item.dot) && 'gm-timeline-dot-custom')}>
                {item.dot}
              </span>
              <span className="gm-timeline-line" />
            </span>
            <div className="gm-timeline-content">
              <div className="gm-timeline-header">
                <strong className="gm-timeline-title">{item.title}</strong>
                {item.time && <time className="gm-timeline-time">{item.time}</time>}
              </div>
              {item.description && <div className="gm-timeline-desc">{item.description}</div>}
            </div>
          </li>
        )
      })}
      {pending && (
        <li className="gm-timeline-item gm-timeline-item-pending">
          <span className="gm-timeline-rail" aria-hidden="true">
            <span className="gm-timeline-dot gm-timeline-dot-pending" />
          </span>
          <div className="gm-timeline-content">
            <div className="gm-timeline-desc">{pending}</div>
          </div>
        </li>
      )}
    </ol>
  )
})
