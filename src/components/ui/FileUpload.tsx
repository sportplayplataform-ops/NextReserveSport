'use client'
import { useState, useRef, useCallback } from 'react'
import { cn } from '@/utils/helpers'
import { Upload, File, X, Image as ImageIcon } from 'lucide-react'

interface FilePreview {
  file: File
  preview?: string
}

interface FileUploadProps {
  onFilesSelected: (files: File[]) => void
  accept?: string
  multiple?: boolean
  maxSize?: number
  maxFiles?: number
  className?: string
}

const formatSize = (bytes: number) => {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

const FileUpload = ({
  onFilesSelected,
  accept,
  multiple = true,
  maxSize = 10,
  maxFiles = 5,
  className,
}: FileUploadProps) => {
  const [files, setFiles] = useState<FilePreview[]>([])
  const [error, setError] = useState<string | null>(null)
  const [isDragOver, setIsDragOver] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const validateAndAdd = useCallback(
    (incomingFiles: FileList | File[]) => {
      setError(null)
      const fileArray = Array.from(incomingFiles)

      if (!multiple && fileArray.length > 1) {
        setError('Only one file is allowed')
        return
      }

      if (files.length + fileArray.length > maxFiles) {
        setError(`Maximum ${maxFiles} files allowed`)
        return
      }

      const oversized = fileArray.find((f) => f.size > maxSize * 1024 * 1024)
      if (oversized) {
        setError(`File "${oversized.name}" exceeds ${maxSize} MB limit`)
        return
      }

      const previews: FilePreview[] = fileArray.map((file) => ({
        file,
        preview: file.type.startsWith('image/') ? URL.createObjectURL(file) : undefined,
      }))

      const updated = multiple ? [...files, ...previews] : previews
      setFiles(updated)
      onFilesSelected(updated.map((p) => p.file))
    },
    [files, maxFiles, maxSize, multiple, onFilesSelected]
  )

  const removeFile = useCallback(
    (index: number) => {
      const file = files[index]
      if (file.preview) URL.revokeObjectURL(file.preview)
      const updated = files.filter((_, i) => i !== index)
      setFiles(updated)
      onFilesSelected(updated.map((p) => p.file))
    },
    [files, onFilesSelected]
  )

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(true)
  }

  const handleDragLeave = () => setIsDragOver(false)

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)
    validateAndAdd(e.dataTransfer.files)
  }

  return (
    <div className={cn('w-full', className)}>
      <div
        className={cn(
          'flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-zinc-300 p-6 transition-colors hover:border-emerald-400 dark:border-zinc-600 dark:hover:border-emerald-500',
          isDragOver && 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/30'
        )}
        onClick={() => inputRef.current?.click()}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') inputRef.current?.click() }}
      >
        <Upload className="mb-2 h-8 w-8 text-zinc-400" />
        <p className="text-sm font-medium text-zinc-600 dark:text-zinc-300">
          Drop files here or click to upload
        </p>
        <p className="mt-1 text-xs text-zinc-400">
          {accept ? `Accepted: ${accept}` : 'All files'} &bull; Max {maxSize} MB{multiple ? ` &bull; Up to ${maxFiles} files` : ''}
        </p>
      </div>

      <input
        ref={inputRef}
        type="file"
        className="hidden"
        accept={accept}
        multiple={multiple}
        onChange={(e) => { if (e.target.files) validateAndAdd(e.target.files) }}
      />

      {error && (
        <p className="mt-2 text-sm text-red-500" role="alert">
          {error}
        </p>
      )}

      {files.length > 0 && (
        <ul className="mt-4 space-y-2">
          {files.map((file, index) => (
            <li
              key={`${file.file.name}-${index}`}
              className="flex items-center gap-3 rounded-lg border border-zinc-200 bg-white p-3 dark:border-zinc-700 dark:bg-zinc-800"
            >
              {file.preview ? (
                <img src={file.preview} alt={file.file.name} className="h-10 w-10 flex-shrink-0 rounded object-cover" />
              ) : (
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded bg-zinc-100 dark:bg-zinc-700">
                  {file.file.type.startsWith('image/') ? (
                    <ImageIcon className="h-5 w-5 text-zinc-400" />
                  ) : (
                    <File className="h-5 w-5 text-zinc-400" />
                  )}
                </div>
              )}
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-zinc-700 dark:text-zinc-300">
                  {file.file.name}
                </p>
                <p className="text-xs text-zinc-400">{formatSize(file.file.size)}</p>
              </div>
              <button
                onClick={(e) => { e.stopPropagation(); removeFile(index) }}
                className="flex-shrink-0 rounded p-1 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-600 dark:hover:bg-zinc-700 dark:hover:text-zinc-300"
                aria-label={`Remove ${file.file.name}`}
              >
                <X className="h-4 w-4" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export { FileUpload }
