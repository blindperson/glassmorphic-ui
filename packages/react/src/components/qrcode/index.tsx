'use client'

import { forwardRef, useMemo, type SVGAttributes } from 'react'
import { join } from '../../utils/internal.js'
import { encodeQRMatrix, type QRLevel } from '../../utils/qr-encode.js'

export type GlassQRCodeProps = {
  value: string
  size?: number
  level?: QRLevel
  quietZone?: number
  bgColor?: string
  fgColor?: string
  className?: string
} & Omit<SVGAttributes<SVGSVGElement>, 'className'>

export const GlassQRCode = forwardRef<SVGSVGElement, GlassQRCodeProps>(function GlassQRCode({
  value,
  size = 160,
  level = 'M',
  quietZone = 4,
  bgColor = '#ffffff',
  fgColor = '#101a37',
  className,
  ...props
}, ref) {
  const safeQuiet = Number.isFinite(quietZone) && quietZone >= 0 ? Math.floor(quietZone) : 4
  const { matrixSize, rects } = useMemo(() => {
    const encoded = encodeQRMatrix(value, level)
    const cells: Array<{ x: number; y: number }> = []
    for (let y = 0; y < encoded.size; y++) {
      for (let x = 0; x < encoded.size; x++) {
        if (encoded.modules[y * encoded.size + x]) {
          cells.push({ x: x + safeQuiet, y: y + safeQuiet })
        }
      }
    }
    return { matrixSize: encoded.size, rects: cells }
  }, [value, level, safeQuiet])

  const totalUnits = matrixSize + safeQuiet * 2

  return (
    <svg
      {...props}
      ref={ref}
      className={join('gm-qrcode', className)}
      width={size}
      height={size}
      viewBox={`0 0 ${totalUnits} ${totalUnits}`}
      shapeRendering="crispEdges"
      role="img"
      aria-label={`二维码：${value}`}
      data-qr-size={matrixSize}
      data-qr-level={level}
    >
      <rect width={totalUnits} height={totalUnits} fill={bgColor} />
      {rects.map(({ x, y }) => (
        <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill={fgColor} />
      ))}
    </svg>
  )
})
