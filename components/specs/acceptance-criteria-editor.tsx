"use client"

import * as React from "react"
import { Plus, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import type { AcceptanceCriterion } from "@/lib/specs-schema"

export function AcceptanceCriteriaEditor({
  criteria,
  onChange,
}: {
  criteria: AcceptanceCriterion[]
  onChange: (criteria: AcceptanceCriterion[]) => void
}) {
  const [editingId, setEditingId] = React.useState<number | null>(null)
  const [editValue, setEditValue] = React.useState("")
  const inputRef = React.useRef<HTMLInputElement>(null)

  React.useEffect(() => {
    if (editingId !== null && inputRef.current) {
      inputRef.current.focus()
    }
  }, [editingId])

  const handleStartEdit = (item: AcceptanceCriterion) => {
    setEditingId(item.id)
    setEditValue(item.text)
  }

  const handleSave = () => {
    if (editingId === null) return
    const trimmed = editValue.trim()
    if (trimmed) {
      onChange(
        criteria.map((c) =>
          c.id === editingId ? { ...c, text: trimmed } : c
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

  const handleToggle = (id: number) => {
    onChange(
      criteria.map((c) =>
        c.id === id ? { ...c, checked: !c.checked } : c
      )
    )
  }

  const handleAdd = () => {
    const newId = Math.max(0, ...criteria.map((c) => c.id)) + 1
    const newItem: AcceptanceCriterion = {
      id: newId,
      text: "",
      checked: false,
    }
    onChange([...criteria, newItem])
    setEditingId(newId)
    setEditValue("")
  }

  const handleDelete = (id: number) => {
    onChange(criteria.filter((c) => c.id !== id))
    if (editingId === id) setEditingId(null)
  }

  return (
    <div className="flex flex-col gap-2 rounded-lg border p-4">
      <div className="flex items-center justify-between">
        <h3 className="text-muted-foreground text-xs font-semibold uppercase tracking-wider">
          Acceptance Criteria
        </h3>
        <Button
          variant="ghost"
          size="sm"
          className="text-muted-foreground h-7 px-2 text-xs"
          onClick={handleAdd}
        >
          <Plus className="size-3.5" />
          Add criteria
        </Button>
      </div>

      {criteria.length === 0 ? (
        <p
          className="text-muted-foreground cursor-pointer text-sm italic"
          onClick={handleAdd}
        >
          Click &quot;Add criteria&quot; to define acceptance criteria.
        </p>
      ) : (
        <div className="flex flex-col gap-1.5">
          {criteria.map((item) => (
            <div key={item.id} className="group flex items-start gap-2">
              <Checkbox
                checked={item.checked}
                onCheckedChange={() => handleToggle(item.id)}
                className="mt-1 shrink-0"
              />
              {editingId === item.id ? (
                <Input
                  ref={inputRef}
                  value={editValue}
                  onChange={(e) => setEditValue(e.target.value)}
                  onBlur={handleSave}
                  onKeyDown={handleKeyDown}
                  placeholder="Describe the acceptance criterion..."
                  className="h-auto py-1 text-sm"
                />
              ) : (
                <p
                  className={`flex-1 cursor-pointer text-sm leading-relaxed hover:text-foreground ${
                    item.checked
                      ? "text-muted-foreground line-through"
                      : "text-muted-foreground"
                  }`}
                  onClick={() => handleStartEdit(item)}
                >
                  {item.text || (
                    <span className="italic">Click to edit...</span>
                  )}
                </p>
              )}
              <button
                type="button"
                className="text-muted-foreground mt-1 shrink-0 opacity-0 transition-opacity hover:text-red-500 group-hover:opacity-100"
                onClick={() => handleDelete(item.id)}
              >
                <X className="size-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
