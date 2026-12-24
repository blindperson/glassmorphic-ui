'use client'

import { forwardRef, useEffect, useState, type CSSProperties, type HTMLAttributes, type ReactNode } from 'react'
import { useGlass } from '../config-provider/index.js'
import { join } from '../../utils/internal.js'

export type GlassWatermarkProps = {
  content?: string
  font?: { color?: string; fontSize?: number; fontFamily?: string }
  rotate?: number
  gap?: [number, number]
  offset?: [number, number]
  zIndex?: number
  className?: string
  children?: ReactNode
} & Omit<HTMLAttributes<HTMLDivElement>, 'className'>

export const GlassWatermark = forwardRef<HTMLDivElement, GlassWatermarkProps>(function GlassWatermark({
  content = 'Glassmorphic UI',
  font,
  rotate = -22,
  gap,
  offset,
  zIndex = 9,
  className,
  children,
  style,
  ...props
}, ref) {
  const { theme } = useGlass()
  const [tile, setTile] = useState<{ url: string; width: number; height: number } | null>(null)

  const fontSize = font?.fontSize ?? 14
  const fontFamily = font?.fontFamily ?? 'system-ui, sans-serif'
  const fontColor = font?.color ?? (theme === 'light' ? 'rgb(28 36 64 / 12%)' : 'rgb(255 255 255 / 12%)')
  const gapX = gap?.[0] ?? 100
  const gapY = gap?.[1] ?? 100
  const offsetX = offset?.[0] ?? 0
  const offsetY = offset?.[1] ?? 0

  useEffect(() => {
    if (typeof document === 'undefined') return
    const canvas = document.createElement('canvas')
    let ctx: CanvasRenderingContext2D | null = null
    try {
      ctx = canvas.getContext('2d')
    } catch {
      return
    }
    if (!ctx) return

    // Set font BEFORE measuring so width reflects actual fontSize & fontFamily
    const fontString = `${fontSize}px ${fontFamily}`
    ctx.font = fontString
    const measuredWidth = Math.ceil(ctx.measureText(content).width)
    const rad = (Math.abs(rotate) * Math.PI) / 180
    const rotatedWidth = Math.ceil(measuredWidth * Math.cos(rad) + fontSize * Math.sin(rad))
    const rotatedHeight = Math.ceil(measuredWidth * Math.sin(rad) + fontSize * Math.cos(rad))
    const width = Math.max(rotatedWidth + gapX, 120)
    const height = Math.max(rotatedHeight + gapY, 80)

    const dpr = Math.max(1, window.devicePixelRatio || 1)
    canvas.width = Math.ceil(width * dpr)
    canvas.height = Math.ceil(height * dpr)

    ctx.scale(dpr, dpr)
    ctx.translate(width / 2, height / 2)
    ctx.rotate((rotate * Math.PI) / 180)
    ctx.font = fontString
    ctx.fillStyle = fontColor
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(content, 0, 0)

    setTile({ url: canvas.toDataURL('image/png'), width, height })
  }, [content, fontColor, fontFamily, fontSize, gapX, gapY, rotate])

  const overlayStyle: CSSProperties = {
    position: 'absolute',
    inset: 0,
    zIndex,
    pointerEvents: 'none',
    backgroundImage: tile ? `url(${tile.url})` : undefined,
    backgroundSize: tile ? `${tile.width}px ${tile.height}px` : undefined,
    backgroundRepeat: 'repeat',
    backgroundPosition: `${offsetX}px ${offsetY}px`,
  }

  return (
    <div
      {...props}
      ref={ref}
      className={join('gm-watermark', className)}
      style={{ position: 'relative', ...(style ?? {}) }}
    >
      {children}
      <div className="gm-watermark-overlay" style={overlayStyle} aria-hidden="true" />
    </div>
  )
})
