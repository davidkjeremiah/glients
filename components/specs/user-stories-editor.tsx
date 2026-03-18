"use client"

import * as React from "react"
import { ArrowRight, Plus, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import type { UserStory } from "@/lib/specs-schema"

const PLACEHOLDER =
  "As a [user type], I want to [action] so I can [outcome]"

export function UserStoriesEditor({
  stories,
  onChange,
}: {
  stories: UserStory[]
  onChange: (stories: UserStory[]) => void
}) {
  const [editingId, setEditingId] = React.useState<number | null>(null)
  const [editValue, setEditValue] = React.useState("")
  const inputRef = React.useRef<HTMLInputElement>(null)

  React.useEffect(() => {
    if (editingId !== null && inputRef.current) {
      inputRef.current.focus()
    }
  }, [editingId])

  const handleStartEdit = (story: UserStory) => {
    setEditingId(story.id)
    setEditValue(story.text)
  }

  const handleSave = () => {
    if (editingId === null) return
    const trimmed = editValue.trim()
    if (trimmed) {
      onChange(
        stories.map((s) => (s.id === editingId ? { ...s, text: trimmed } : s))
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

  const handleAdd = () => {
    const newId = Math.max(0, ...stories.map((s) => s.id)) + 1
    const newStory = { id: newId, text: PLACEHOLDER }
    onChange([...stories, newStory])
    setEditingId(newId)
    setEditValue(PLACEHOLDER)
  }

  const handleDelete = (id: number) => {
    onChange(stories.filter((s) => s.id !== id))
    if (editingId === id) setEditingId(null)
  }

  return (
    <div className="flex flex-col gap-2 rounded-lg border p-4">
      <div className="flex items-center justify-between">
        <h3 className="text-muted-foreground text-xs font-semibold uppercase tracking-wider">
          User Stories
        </h3>
        <Button
          variant="ghost"
          size="sm"
          className="text-muted-foreground h-7 px-2 text-xs"
          onClick={handleAdd}
        >
          <Plus className="size-3.5" />
          Add story
        </Button>
      </div>

      {stories.length === 0 ? (
        <p
          className="text-muted-foreground cursor-pointer text-sm italic"
          onClick={handleAdd}
        >
          Click &quot;Add story&quot; to add your first user story.
        </p>
      ) : (
        <div className="flex flex-col gap-1.5">
          {stories.map((story) => (
            <div key={story.id} className="group flex items-start gap-2">
              <ArrowRight className="text-muted-foreground mt-1.5 size-3.5 shrink-0" />
              {editingId === story.id ? (
                <Input
                  ref={inputRef}
                  value={editValue}
                  onChange={(e) => setEditValue(e.target.value)}
                  onBlur={handleSave}
                  onKeyDown={handleKeyDown}
                  className="h-auto py-1 text-sm"
                />
              ) : (
                <p
                  className="text-muted-foreground flex-1 cursor-pointer text-sm leading-relaxed hover:text-foreground"
                  onClick={() => handleStartEdit(story)}
                >
                  {story.text}
                </p>
              )}
              <button
                type="button"
                className="text-muted-foreground mt-1 shrink-0 opacity-0 transition-opacity hover:text-red-500 group-hover:opacity-100"
                onClick={() => handleDelete(story.id)}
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
