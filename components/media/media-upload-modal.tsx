"use client"

import { useState, useCallback } from "react"
import { Modal } from "../ui/modal"
import { FileUpload, Input } from "../ui/form-components"
import { Button } from "../ui/button"
import { ImageIcon, FileIcon, X } from "lucide-react"

interface MediaFile {
  id: string
  name: string
  size: number
  type: string
  url: string
  alt?: string
}

interface MediaUploadModalProps {
  isOpen: boolean
  onClose: () => void
  onUpload: (files: MediaFile[]) => void
}

export function MediaUploadModal({ isOpen, onClose, onUpload }: MediaUploadModalProps) {
  const [selectedFiles, setSelectedFiles] = useState<File[]>([])
  const [uploading, setUploading] = useState(false)
  const [altTexts, setAltTexts] = useState<Record<string, string>>({})

  const handleFileSelect = useCallback((files: FileList | null) => {
    if (files) {
      const newFiles = Array.from(files)
      setSelectedFiles((prev) => [...prev, ...newFiles])

      // Initialize alt texts for new files
      const newAltTexts: Record<string, string> = {}
      newFiles.forEach((file, index) => {
        const key = `${file.name}-${file.size}-${index}`
        newAltTexts[key] = ""
      })
      setAltTexts((prev) => ({ ...prev, ...newAltTexts }))
    }
  }, [])

  const removeFile = (index: number) => {
    const file = selectedFiles[index]
    const key = `${file.name}-${file.size}-${index}`

    setSelectedFiles((prev) => prev.filter((_, i) => i !== index))
    setAltTexts((prev) => {
      const newAltTexts = { ...prev }
      delete newAltTexts[key]
      return newAltTexts
    })
  }

  const updateAltText = (index: number, altText: string) => {
    const file = selectedFiles[index]
    const key = `${file.name}-${file.size}-${index}`
    setAltTexts((prev) => ({ ...prev, [key]: altText }))
  }

  const handleUpload = async () => {
    if (selectedFiles.length === 0) return

    setUploading(true)

    try {
      // Simulate upload process
      const uploadedFiles: MediaFile[] = selectedFiles.map((file, index) => {
        const key = `${file.name}-${file.size}-${index}`
        return {
          id: `file-${Date.now()}-${index}`,
          name: file.name,
          size: file.size,
          type: file.type,
          url: URL.createObjectURL(file),
          alt: altTexts[key] || "",
        }
      })

      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 1500))

      onUpload(uploadedFiles)
      handleClose()
    } catch (error) {
      console.error("Upload failed:", error)
    } finally {
      setUploading(false)
    }
  }

  const handleClose = () => {
    setSelectedFiles([])
    setAltTexts({})
    setUploading(false)
    onClose()
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes"
    const k = 1024
    const sizes = ["Bytes", "KB", "MB", "GB"]
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Number.parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]
  }

  const isImage = (type: string) => type.startsWith("image/")

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Upload Media Files" size="lg">
      <div className="space-y-6">
        {/* File Upload Area */}
        <FileUpload
          accept="image/*,video/*,audio/*,.pdf,.doc,.docx"
          multiple
          onChange={handleFileSelect}
          disabled={uploading}
        />

        {/* Selected Files */}
        {selectedFiles.length > 0 && (
          <div className="space-y-4">
            <h4 className="text-sm font-medium" style={{ color: "var(--gray-700)" }}>
              Selected Files ({selectedFiles.length})
            </h4>

            <div className="max-h-96 overflow-y-auto space-y-3">
              {selectedFiles.map((file, index) => {
                const key = `${file.name}-${file.size}-${index}`
                return (
                  <div
                    key={key}
                    className="flex items-start gap-3 p-3 border rounded-lg"
                    style={{
                      borderColor: "var(--gray-200)",
                      backgroundColor: "var(--gray-25)",
                    }}
                  >
                    {/* File Icon/Preview */}
                    <div className="flex-shrink-0">
                      {isImage(file.type) ? (
                        <div
                          className="w-12 h-12 rounded-lg flex items-center justify-center"
                          style={{ backgroundColor: "var(--brand-100)" }}
                        >
                          <ImageIcon className="w-6 h-6" style={{ color: "var(--brand-600)" }} />
                        </div>
                      ) : (
                        <div
                          className="w-12 h-12 rounded-lg flex items-center justify-center"
                          style={{ backgroundColor: "var(--gray-100)" }}
                        >
                          <FileIcon className="w-6 h-6" style={{ color: "var(--gray-600)" }} />
                        </div>
                      )}
                    </div>

                    {/* File Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="text-sm font-medium truncate" style={{ color: "var(--gray-900)" }}>
                            {file.name}
                          </p>
                          <p className="text-xs" style={{ color: "var(--gray-500)" }}>
                            {formatFileSize(file.size)} • {file.type}
                          </p>
                        </div>

                        <button
                          onClick={() => removeFile(index)}
                          className="p-1 hover:bg-red-100 rounded-full transition-colors"
                          disabled={uploading}
                        >
                          <X className="w-4 h-4" style={{ color: "var(--error-500)" }} />
                        </button>
                      </div>

                      {/* Alt Text for Images */}
                      {isImage(file.type) && (
                        <div className="mt-2">
                          <Input
                            placeholder="Alt text for accessibility"
                            value={altTexts[key] || ""}
                            onChange={(e) => updateAltText(index, e.target.value)}
                            disabled={uploading}
                            size="sm"
                          />
                        </div>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-3 justify-end pt-4 border-t" style={{ borderColor: "var(--gray-200)" }}>
          <Button type="button" variant="ghost" onClick={handleClose} disabled={uploading}>
            Cancel
          </Button>
          <Button
            type="button"
            variant="primary"
            onClick={handleUpload}
            disabled={selectedFiles.length === 0}
            loading={uploading}
          >
            {uploading ? "Uploading..." : `Upload ${selectedFiles.length} File${selectedFiles.length !== 1 ? "s" : ""}`}
          </Button>
        </div>
      </div>
    </Modal>
  )
}
