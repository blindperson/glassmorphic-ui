'use client'

import {
  forwardRef,
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ImgHTMLAttributes,
  type ReactNode,
} from 'react'
import { createPortal } from 'react-dom'
import { useGlass } from '../config-provider/index.js'
import { join, lockBodyScroll } from '../../utils/internal.js'

export type GlassImageProps = Omit<ImgHTMLAttributes<HTMLImageElement>, 'width' | 'height'> & {
  src: string
  alt: string
  width?: number | string
  height?: number | string
  aspectRatio?: string
  caption?: ReactNode
  fallback?: ReactNode
  preview?: boolean
  previewSrc?: string
  radius?: 'sm' | 'md' | 'lg' | 'xl'
}

export const GlassImage = forwardRef<HTMLImageElement, GlassImageProps>(function GlassImage({
  src,
  alt,
  width,
  height,
  aspectRatio,
  caption,
  fallback,
  preview = true,
  previewSrc,
  radius = 'lg',
  className,
  style,
  onError,
  ...props
}, ref) {
  const { theme, reduceTransparency } = useGlass()
  const [failed, setFailed] = useState(false)
  const [previewOpen, setPreviewOpen] = useState(false)
  const [scale, setScale] = useState(1)
  const [rotate, setRotate] = useState(0)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const closeBtnRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    setFailed(false)
  }, [src])

  const openLightbox = () => {
    if (!preview || failed) return
    setScale(1)
    setRotate(0)
    setPreviewOpen(true)
  }

  const closeLightbox = useCallback(() => {
    setPreviewOpen(false)
    queueMicrotask(() => triggerRef.current?.focus())
  }, [])

  useEffect(() => {
    if (!previewOpen) return
    const unlock = lockBodyScroll()
    closeBtnRef.current?.focus()
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        closeLightbox()
      } else if (event.key === '+' || event.key === '=') {
        setScale((s) => Math.min(3, Number((s + 0.25).toFixed(2))))
      } else if (event.key === '-') {
        setScale((s) => Math.max(0.5, Number((s - 0.25).toFixed(2))))
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      unlock()
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [previewOpen, closeLightbox])

  const frameStyle: CSSProperties = {
    ...(width !== undefined ? { width } : {}),
    ...(height !== undefined ? { height } : {}),
    ...(aspectRatio ? { aspectRatio } : {}),
    ...style,
  }

  const imgElement = failed ? (
    <div className="gm-image-fallback" role="img" aria-label={alt}>
      {fallback ?? (
        <>
          <span aria-hidden="true">🖼</span>
          <span>{alt || '图片加载失败'}</span>
        </>
      )}
    </div>
  ) : (
    <img
      {...props}
      ref={ref}
      src={src}
      alt={alt}
      className="gm-image-img"
      onError={(event) => {
        setFailed(true)
        onError?.(event)
      }}
    />
  )

  return (
    <figure className={join('gm-image', `gm-radius-${radius}`, className)} style={frameStyle}>
      <div className="gm-image-frame">
        {preview && !failed ? (
          <button
            ref={triggerRef}
            type="button"
            className="gm-image-trigger"
            aria-label={`预览图片：${alt}`}
            onClick={openLightbox}
          >
            {imgElement}
            <span className="gm-image-mask" aria-hidden="true">点击预览</span>
          </button>
        ) : (
          imgElement
        )}
      </div>
      {caption && <figcaption className="gm-image-caption">{caption}</figcaption>}

      {previewOpen && typeof document !== 'undefined' && createPortal(
        <div
          className={join('gm-image-lightbox', `gm-theme-${theme}`, reduceTransparency && 'gm-reduce-transparency')}
          role="dialog"
          aria-modal="true"
          aria-label={`图片预览：${alt}`}
          onClick={(event) => {
            if (event.target === event.currentTarget) closeLightbox()
          }}
        >
          <div className="gm-image-lightbox-stage">
            <img
              src={previewSrc ?? src}
              alt={alt}
              className="gm-image-lightbox-img"
              style={{ transform: `scale(${scale}) rotate(${rotate}deg)` }}
            />
          </div>
          <div className="gm-image-lightbox-toolbar" role="toolbar" aria-label="图片预览控制">
            <button type="button" className="gm-image-tool-btn" aria-label="缩小" onClick={() => setScale((s) => Math.max(0.5, Number((s - 0.25).toFixed(2))))}>−</button>
            <span className="gm-image-zoom-readout">{Math.round(scale * 100)}%</span>
            <button type="button" className="gm-image-tool-btn" aria-label="放大" onClick={() => setScale((s) => Math.min(3, Number((s + 0.25).toFixed(2))))}>+</button>
            <button type="button" className="gm-image-tool-btn" aria-label="旋转 90 度" onClick={() => setRotate((r) => (r + 90) % 360)}>↻</button>
            <button type="button" className="gm-image-tool-btn" aria-label="重置视图" onClick={() => { setScale(1); setRotate(0) }}>1:1</button>
            <button ref={closeBtnRef} type="button" className="gm-image-tool-btn gm-image-tool-close" aria-label="关闭预览" onClick={closeLightbox}>×</button>
          </div>
        </div>,
        document.body,
      )}
    </figure>
  )
})
