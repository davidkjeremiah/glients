"use client"

import * as React from "react"
import { Check, Upload, X } from "lucide-react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { SOURCE_TYPES, type SourceType } from "@/lib/sources-schema"

const ALLOWED_EXTENSIONS = new Set([
  "txt",
  "md",
  "docx",
  "pdf",
  "csv",
  "tsv",
  "mp3",
  "mp4",
  "wav",
  "m4a",
  "json",
])

function getExtension(filename: string) {
  const parts = filename.split(".")
  return parts.length > 1 ? parts.pop()!.toLowerCase() : ""
}

function autoDetectType(file: File): SourceType {
  const ext = getExtension(file.name)
  const nameLower = file.name.toLowerCase()

  if (["mp3", "mp4", "wav", "m4a"].includes(ext)) return "interviews"
  if (["csv", "tsv"].includes(ext)) return "surveys"
  if (
    nameLower.includes("prd") ||
    nameLower.includes("spec") ||
    nameLower.includes("roadmap") ||
    nameLower.includes("documentation") ||
    nameLower.includes("guide")
  )
    return "product_docs"
  return "notes"
}

interface PendingFile {
  file: File
  type: SourceType
}

export function SourcesUploadZone({
  onFilesAccepted,
}: {
  onFilesAccepted: (files: { name: string; type: SourceType }[]) => void
}) {
  const [isDragOver, setIsDragOver] = React.useState(false)
  const [pendingFiles, setPendingFiles] = React.useState<PendingFile[]>([])
  const fileInputRef = React.useRef<HTMLInputElement>(null)

  function handleFiles(files: FileList | null) {
    if (!files || files.length === 0) return

    const accepted: File[] = []
    const rejected: string[] = []

    Array.from(files).forEach((file) => {
      const ext = getExtension(file.name)
      if (ALLOWED_EXTENSIONS.has(ext)) {
        accepted.push(file)
      } else {
        rejected.push(file.name)
      }
    })

    if (rejected.length > 0) {
      toast.error(
        `Unsupported file type${rejected.length > 1 ? "s" : ""}. Accepts txt, md, docx, pdf, csv, tsv, mp3, mp4, wav, m4a, and json.`,
        { description: rejected.join(", ") }
      )
    }

    if (accepted.length > 0) {
      const withTypes = accepted.map((file) => ({
        file,
        type: autoDetectType(file),
      }))
      setPendingFiles((prev) => [...prev, ...withTypes])
    }

    if (fileInputRef.current) fileInputRef.current.value = ""
  }

  function handleDragOver(e: React.DragEvent) {
    e.preventDefault()
    setIsDragOver(true)
  }

  function handleDragLeave(e: React.DragEvent) {
    e.preventDefault()
    setIsDragOver(false)
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault()
    setIsDragOver(false)
    handleFiles(e.dataTransfer.files)
  }

  function handleTypeChange(index: number, type: SourceType) {
    setPendingFiles((prev) =>
      prev.map((pf, i) => (i === index ? { ...pf, type } : pf))
    )
  }

  function handleConfirm() {
    onFilesAccepted(
      pendingFiles.map((pf) => ({ name: pf.file.name, type: pf.type }))
    )
    toast.success(`${pendingFiles.length} file(s) queued for upload`)
    setPendingFiles([])
  }

  function handleCancel() {
    setPendingFiles([])
  }

  function handleRemoveFile(index: number) {
    setPendingFiles((prev) => prev.filter((_, i) => i !== index))
  }

  return (
    <div className="flex flex-col gap-3">
      {/* Drop zone */}
      <div
        role="button"
        tabIndex={0}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") fileInputRef.current?.click()
        }}
        className={`flex cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed px-6 py-10 transition-colors ${
          isDragOver
            ? "border-primary bg-primary/5"
            : "border-border hover:border-primary/40 hover:bg-muted/50"
        }`}
      >
        <div className="bg-muted flex size-10 items-center justify-center rounded-full">
          <Upload className="text-muted-foreground size-5" />
        </div>
        <div className="text-center">
          <p className="text-sm font-medium">
            Drop files here or click to upload
          </p>
          <p className="text-muted-foreground mt-1 text-xs">
            Transcripts, audio, CSV, PDF, DOCX, or plain text
          </p>
        </div>
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept=".txt,.md,.docx,.pdf,.csv,.tsv,.mp3,.mp4,.wav,.m4a,.json"
          className="hidden"
          onChange={(e) => handleFiles(e.target.files)}
        />
      </div>

      {/* Pending files — source type selector */}
      {pendingFiles.length > 0 && (
        <div className="rounded-lg border p-4">
          <p className="text-muted-foreground mb-3 text-xs font-medium uppercase tracking-wider">
            Classify your files
          </p>
          <div className="flex flex-col gap-2">
            {pendingFiles.map((pf, index) => (
              <div
                key={`${pf.file.name}-${index}`}
                className="flex items-center gap-2"
              >
                <span className="min-w-0 flex-1 truncate text-sm">
                  {pf.file.name}
                </span>
                <Select
                  value={pf.type}
                  onValueChange={(val) =>
                    handleTypeChange(index, val as SourceType)
                  }
                >
                  <SelectTrigger className="w-[140px]" size="sm">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {SOURCE_TYPES.map((st) => (
                      <SelectItem key={st.value} value={st.value}>
                        {st.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Button
                  variant="ghost"
                  size="icon"
                  className="size-8"
                  onClick={() => handleRemoveFile(index)}
                >
                  <X className="size-3.5" />
                  <span className="sr-only">Remove</span>
                </Button>
              </div>
            ))}
          </div>
          <div className="mt-3 flex items-center gap-2">
            <Button size="sm" onClick={handleConfirm}>
              <Check className="size-4" />
              Confirm & Upload
            </Button>
            <Button variant="outline" size="sm" onClick={handleCancel}>
              Cancel
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
