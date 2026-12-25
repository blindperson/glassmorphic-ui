'use client'

import { forwardRef, useMemo, type SVGAttributes } from 'react'
import { join } from '../../utils/internal.js'
import { encodeQRMatrix, type QRLevel } from '../../utils/qr-encode.js'

export type GlassQRCodeStatus = 'active' | 'expired' | 'loading' | 'scanned'

export type GlassQRCodeProps = {
  value: string
  size?: number
  level?: QRLevel
  quietZone?: number
  bgColor?: string
  fgColor?: string
  /** Optional centered logo image URL (recommend level="H" when used) */
  logo?: string
  logoSize?: number
  status?: GlassQRCodeStatus
  onRefresh?: () => void
  className?: string
} & Omit<SVGAttributes<SVGSVGElement>, 'className'>

export const GlassQRCode = forwardRef<SVGSVGElement, GlassQRCodeProps>(function GlassQRCode({
  value,
  size = 160,
  level = 'M',
  quietZone = 4,
  bgColor = '#ffffff',
  fgColor = '#101a37',
  logo,
  logoSize,
  status = 'active',
  onRefresh,
  className,
  ...props
}, ref) {
  const safeQuiet = Number.isFinite(quietZone) && quietZone >= 0 ? Math.floor(quietZone) : 4
  const effectiveLevel: QRLevel = logo && level === 'L' ? 'Q' : level
  const { matrixSize, rects } = useMemo(() => {
    const encoded = encodeQRMatrix(value, effectiveLevel)
    const cells: Array<{ x: number; y: number }> = []
    for (let y = 0; y < encoded.size; y++) {
      for (let x = 0; x < encoded.size; x++) {
        if (encoded.modules[y * encoded.size + x]) {
          cells.push({ x: x + safeQuiet, y: y + safeQuiet })
        }
      }
    }
    return { matrixSize: encoded.size, rects: cells }
  }, [value, effectiveLevel, safeQuiet])

  const totalUnits = matrixSize + safeQuiet * 2
  const logoPx = logoSize ?? Math.round(size * 0.22)
  const logoUnits = (logoPx / size) * totalUnits
  const logoPos = (totalUnits - logoUnits) / 2
  const padUnits = logoUnits * 0.16

  const svg = (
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
      data-qr-level={effectiveLevel}
    >
      <rect width={totalUnits} height={totalUnits} fill={bgColor} />
      {rects.map(({ x, y }) => (
        <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill={fgColor} />
      ))}
      {logo && (
        <g shapeRendering="geometricPrecision">
          <rect
            x={logoPos - padUnits}
            y={logoPos - padUnits}
            width={logoUnits + padUnits * 2}
            height={logoUnits + padUnits * 2}
            rx={padUnits * 1.4}
            fill={bgColor}
          />
          <image
            href={logo}
            x={logoPos}
            y={logoPos}
            width={logoUnits}
            height={logoUnits}
            preserveAspectRatio="xMidYMid slice"
          />
        </g>
      )}
    </svg>
  )

  if (status === 'active') return svg

  return (
    <div className="gm-qrcode-wrap" style={{ width: size, height: size }}>
      {svg}
      <div className="gm-qrcode-overlay" role="status" aria-live="polite">
        {status === 'loading' && (
          <>
            <span className="gm-button-spinner" aria-hidden="true" />
            <span>生成中…</span>
          </>
        )}
        {status === 'scanned' && (
          <>
            <span className="gm-qrcode-status-icon gm-qrcode-status-success" aria-hidden="true">✓</span>
            <span>已扫描</span>
          </>
        )}
        {status === 'expired' && (
          <>
            <span>二维码已过期</span>
            {onRefresh && (
              <button type="button" className="gm-qrcode-refresh" onClick={onRefresh}>
                ↻ 点击刷新
              </button>
            )}
          </>
        )}
      </div>
    </div>
  )
})
