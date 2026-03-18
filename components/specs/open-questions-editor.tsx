"use client"

import * as React from "react"
import { Check, HelpCircle, Plus, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import type { OpenQuestion } from "@/lib/specs-schema"

export function OpenQuestionsEditor({
  questions,
  onChange,
}: {
  questions: OpenQuestion[]
  onChange: (questions: OpenQuestion[]) => void
}) {
  const [editingId, setEditingId] = React.useState<number | null>(null)
  const [editValue, setEditValue] = React.useState("")
  const [editingResolution, setEditingResolution] = React.useState<
    number | null
  >(null)
  const [resolutionValue, setResolutionValue] = React.useState("")
  const inputRef = React.useRef<HTMLInputElement>(null)
  const resolutionRef = React.useRef<HTMLInputElement>(null)

  React.useEffect(() => {
    if (editingId !== null && inputRef.current) {
      inputRef.current.focus()
    }
  }, [editingId])

  React.useEffect(() => {
    if (editingResolution !== null && resolutionRef.current) {
      resolutionRef.current.focus()
    }
  }, [editingResolution])

  const handleStartEdit = (q: OpenQuestion) => {
    setEditingId(q.id)
    setEditValue(q.text)
  }

  const handleSave = () => {
    if (editingId === null) return
    const trimmed = editValue.trim()
    if (trimmed) {
      onChange(
        questions.map((q) =>
          q.id === editingId ? { ...q, text: trimmed } : q
        )
      )
    }
    setEditingId(null)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault()
      handleSave()
    } else if (e.key === "Escape") {
      setEditingId(null)
    }
  }

  const handleToggleResolved = (id: number) => {
    const q = questions.find((q) => q.id === id)
    if (!q) return

    if (!q.resolved) {
      // Opening resolved — show resolution input
      onChange(
        questions.map((q) =>
          q.id === id ? { ...q, resolved: true } : q
        )
      )
      setEditingResolution(id)
      setResolutionValue(q.resolution || "")
    } else {
      // Un-resolving
      onChange(
        questions.map((q) =>
          q.id === id ? { ...q, resolved: false, resolution: undefined } : q
        )
      )
    }
  }

  const handleSaveResolution = () => {
    if (editingResolution === null) return
    const trimmed = resolutionValue.trim()
    onChange(
      questions.map((q) =>
        q.id === editingResolution
          ? { ...q, resolution: trimmed || undefined }
          : q
      )
    )
    setEditingResolution(null)
  }

  const handleResolutionKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault()
      handleSaveResolution()
    } else if (e.key === "Escape") {
      setEditingResolution(null)
    }
  }

  const handleAdd = () => {
    const newId = Math.max(0, ...questions.map((q) => q.id)) + 1
    const newQuestion: OpenQuestion = {
      id: newId,
      text: "",
      resolved: false,
    }
    onChange([...questions, newQuestion])
    setEditingId(newId)
    setEditValue("")
  }

  const handleDelete = (id: number) => {
    onChange(questions.filter((q) => q.id !== id))
    if (editingId === id) setEditingId(null)
    if (editingResolution === id) setEditingResolution(null)
  }

  return (
    <div className="flex flex-col gap-2 rounded-lg border p-4">
      <div className="flex items-center justify-between">
        <h3 className="text-muted-foreground text-xs font-semibold uppercase tracking-wider">
          Open Questions
        </h3>
        <Button
          variant="ghost"
          size="sm"
          className="text-muted-foreground h-7 px-2 text-xs"
          onClick={handleAdd}
        >
          <Plus className="size-3.5" />
          Add question
        </Button>
      </div>

      {questions.length === 0 ? (
        <p
          className="text-muted-foreground cursor-pointer text-sm italic"
          onClick={handleAdd}
        >
          Click &quot;Add question&quot; to flag open questions.
        </p>
      ) : (
        <div className="flex flex-col gap-2">
          {questions.map((q) => (
            <div key={q.id} className="group flex flex-col gap-1">
              <div className="flex items-start gap-2">
                <button
                  type="button"
                  className="mt-0.5 shrink-0"
                  onClick={() => handleToggleResolved(q.id)}
                  title={q.resolved ? "Mark as open" : "Mark as resolved"}
                >
                  {q.resolved ? (
                    <Check className="size-4 text-emerald-500" />
                  ) : (
                    <HelpCircle className="text-muted-foreground size-4" />
                  )}
                </button>
                {editingId === q.id ? (
                  <Input
                    ref={inputRef}
                    value={editValue}
                    onChange={(e) => setEditValue(e.target.value)}
                    onBlur={handleSave}
                    onKeyDown={handleKeyDown}
                    placeholder="What needs to be decided?"
                    className="h-auto py-1 text-sm"
                  />
                ) : (
                  <p
                    className={`flex-1 cursor-pointer text-sm leading-relaxed hover:text-foreground ${
                      q.resolved
                        ? "text-muted-foreground line-through"
                        : "text-muted-foreground"
                    }`}
                    onClick={() => handleStartEdit(q)}
                  >
                    {q.text || (
                      <span className="italic">Click to edit...</span>
                    )}
                  </p>
                )}
                <button
                  type="button"
                  className="text-muted-foreground mt-1 shrink-0 opacity-0 transition-opacity hover:text-red-500 group-hover:opacity-100"
                  onClick={() => handleDelete(q.id)}
                >
                  <X className="size-3.5" />
                </button>
              </div>

              {/* Resolution field */}
              {q.resolved && (
                <div className="ml-6">
                  {editingResolution === q.id ? (
                    <Input
                      ref={resolutionRef}
                      value={resolutionValue}
                      onChange={(e) => setResolutionValue(e.target.value)}
                      onBlur={handleSaveResolution}
                      onKeyDown={handleResolutionKeyDown}
                      placeholder="Enter resolution..."
                      className="h-auto py-1 text-xs"
                    />
                  ) : (
                    <p
                      className="text-muted-foreground cursor-pointer text-xs italic hover:text-foreground"
                      onClick={() => {
                        setEditingResolution(q.id)
                        setResolutionValue(q.resolution || "")
                      }}
                    >
                      {q.resolution
                        ? `Resolution: ${q.resolution}`
                        : "Click to add resolution..."}
                    </p>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
