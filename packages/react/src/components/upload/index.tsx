'use client'

import {
  forwardRef,
  useId,
  useRef,
  useState,
  type ChangeEvent,
  type DragEvent,
  type InputHTMLAttributes,
  type ReactNode,
} from 'react'
import { join, mergeRefs } from '../../utils/internal.js'

export type GlassUploadFile = {
  uid: string
  name: string
  status: 'ready' | 'uploading' | 'done' | 'error'
  percent?: number
  thumbUrl?: string
}

export type GlassUploadRejectReason = 'size' | 'type' | 'count'

export type GlassUploadRejection = {
  file: File
  reason: GlassUploadRejectReason
}

export type GlassUploadProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'onChange' | 'className'> & {
  fileList?: GlassUploadFile[]
  onChange?: (files: File[]) => void
  onRemove?: (uid: string) => void
  onReject?: (rejected: GlassUploadRejection[]) => void
  maxCount?: number
  /** Maximum file size in bytes */
  maxSize?: number
  listType?: 'text' | 'picture'
  dragText?: ReactNode
  hint?: ReactNode
  className?: string
}

const statusLabels: Record<Exclude<GlassUploadFile['status'], 'uploading'>, string> = {
  ready: '待上传',
  done: '已完成',
  error: '上传失败',
}

function matchesAccept(file: File, accept?: string): boolean {
  if (!accept || !accept.trim()) return true
  const tokens = accept.split(',').map((token) => token.trim().toLowerCase()).filter(Boolean)
  if (tokens.length === 0) return true
  const fileName = file.name.toLowerCase()
  const fileType = file.type.toLowerCase()
  return tokens.some((token) => {
    if (token === '*' || token === '*/*') return true
    if (token.startsWith('.')) return fileName.endsWith(token)
    if (token.endsWith('/*')) return fileType.startsWith(token.slice(0, -1))
    return fileType === token
  })
}

export const GlassUpload = forwardRef<HTMLInputElement, GlassUploadProps>(function GlassUpload({
  fileList = [],
  onChange,
  onRemove,
  onReject,
  maxCount,
  maxSize,
  listType = 'text',
  dragText = '点击或拖拽文件到此处上传',
  hint,
  disabled,
  accept,
  multiple,
  className,
  id: suppliedId,
  ...props
}, ref) {
  const generatedId = useId()
  const id = suppliedId ?? `gm-upload-${generatedId}`
  const inputRef = useRef<HTMLInputElement>(null)
  const [dragOver, setDragOver] = useState(false)

  const reachedMax = maxCount !== undefined && maxCount > 0 && fileList.length >= maxCount
  const zoneDisabled = Boolean(disabled || reachedMax)

  const handleFiles = (files: FileList | null, filterAccept: boolean) => {
    if (!files || zoneDisabled) return
    const incoming = Array.from(files)
    const accepted: File[] = []
    const rejected: GlassUploadRejection[] = []

    const remainingSlots = maxCount !== undefined && maxCount > 0
      ? Math.max(0, maxCount - fileList.length)
      : Infinity

    for (const file of incoming) {
      if (filterAccept && !matchesAccept(file, accept)) {
        rejected.push({ file, reason: 'type' })
        continue
      }
      if (maxSize !== undefined && maxSize > 0 && file.size > maxSize) {
        rejected.push({ file, reason: 'size' })
        continue
      }
      if ((!multiple && accepted.length >= 1) || accepted.length >= remainingSlots) {
        rejected.push({ file, reason: 'count' })
        continue
      }
      accepted.push(file)
    }

    if (rejected.length > 0) onReject?.(rejected)
    if (accepted.length > 0) onChange?.(accepted)
  }

  const onInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    handleFiles(event.target.files, false)
    if (inputRef.current) inputRef.current.value = ''
  }

  const onDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault()
    setDragOver(false)
    handleFiles(event.dataTransfer.files, true)
  }

  return (
    <div className={join('gm-upload', `gm-upload-${listType}`, className)}>
      <div
        className={join('gm-upload-zone', dragOver && 'gm-upload-zone-active', zoneDisabled && 'gm-upload-disabled')}
        onDragOver={(event) => {
          event.preventDefault()
          if (!zoneDisabled) setDragOver(true)
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={onDrop}
        onClick={() => !zoneDisabled && inputRef.current?.click()}
        role="button"
        tabIndex={zoneDisabled ? -1 : 0}
        aria-disabled={zoneDisabled || undefined}
        aria-label={typeof dragText === 'string' ? dragText : '文件上传区域'}
        onKeyDown={(event) => {
          if (zoneDisabled) return
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault()
            inputRef.current?.click()
          }
        }}
      >
        <input
          {...props}
          id={id}
          ref={mergeRefs(inputRef, ref)}
          type="file"
          className="gm-upload-input"
          onChange={onInputChange}
          disabled={zoneDisabled}
          accept={accept}
          multiple={multiple}
          tabIndex={-1}
          aria-hidden="true"
        />
        <div className="gm-upload-icon" aria-hidden="true">⬆</div>
        <div className="gm-upload-text">{reachedMax ? `已达上传上限（${fileList.length} / ${maxCount}）` : dragText}</div>
        {(hint || maxCount !== undefined) && (
          <div className="gm-upload-hint">
            {hint}
            {maxCount !== undefined && (
              <span className="gm-upload-counter">{hint ? ' · ' : ''}已选 {fileList.length} / {maxCount}</span>
            )}
          </div>
        )}
      </div>
      {fileList.length > 0 && (
        <ul className={join('gm-upload-list', `gm-upload-list-${listType}`)} aria-label="已选文件">
          {fileList.map((file) => (
            <li key={file.uid} className={join('gm-upload-item', `gm-upload-item-${file.status}`)}>
              {listType === 'picture' && (
                <span className="gm-upload-thumb" aria-hidden="true">
                  {file.thumbUrl ? <img src={file.thumbUrl} alt="" /> : '🖼'}
                </span>
              )}
              <span className="gm-upload-name">{file.name}</span>
              <span className="gm-upload-status">
                {file.status === 'uploading' ? `${file.percent ?? 0}%` : statusLabels[file.status]}
              </span>
              <button
                type="button"
                className="gm-upload-remove"
                aria-label={`移除 ${file.name}`}
                disabled={disabled}
                onClick={() => onRemove?.(file.uid)}
              >
                <span aria-hidden="true">×</span>
              </button>
              {file.status === 'uploading' && (
                <span className="gm-upload-progress" style={{ width: `${file.percent ?? 0}%` }} aria-hidden="true" />
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
})
