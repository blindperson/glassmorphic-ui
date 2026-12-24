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
}

export type GlassUploadProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'onChange' | 'className'> & {
  fileList?: GlassUploadFile[]
  onChange?: (files: File[]) => void
  onRemove?: (uid: string) => void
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

  const handleFiles = (files: FileList | null, filterAccept: boolean) => {
    if (!files || disabled) return
    let next = Array.from(files)
    if (filterAccept) {
      next = next.filter((file) => matchesAccept(file, accept))
    }
    if (!multiple && next.length > 1) {
      next = next.slice(0, 1)
    }
    if (next.length > 0) onChange?.(next)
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
    <div className={join('gm-upload', className)}>
      <div
        className={join('gm-upload-zone', dragOver && 'gm-upload-zone-active', disabled && 'gm-upload-disabled')}
        onDragOver={(event) => {
          event.preventDefault()
          if (!disabled) setDragOver(true)
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={onDrop}
        onClick={() => !disabled && inputRef.current?.click()}
        role="button"
        tabIndex={disabled ? -1 : 0}
        aria-disabled={disabled || undefined}
        aria-label={typeof dragText === 'string' ? dragText : '文件上传区域'}
        onKeyDown={(event) => {
          if (disabled) return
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
          disabled={disabled}
          accept={accept}
          multiple={multiple}
          tabIndex={-1}
          aria-hidden="true"
        />
        <div className="gm-upload-icon" aria-hidden="true">⬆</div>
        <div className="gm-upload-text">{dragText}</div>
        {hint && <div className="gm-upload-hint">{hint}</div>}
      </div>
      {fileList.length > 0 && (
        <ul className="gm-upload-list" aria-label="已选文件">
          {fileList.map((file) => (
            <li key={file.uid} className={join('gm-upload-item', `gm-upload-item-${file.status}`)}>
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
