"use client"

import * as React from "react"
import { ArrowRight, Pencil, Sparkles } from "lucide-react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"

export function SpecSectionEditor({
  heading,
  content,
  onChange,
  evidenceLink,
  placeholder,
}: {
  heading: string
  content: string
  onChange: (value: string) => void
  evidenceLink?: { sources: number; insights: number }
  placeholder?: string
}) {
  const [editing, setEditing] = React.useState(false)
  const [draft, setDraft] = React.useState(content)
  const textareaRef = React.useRef<HTMLTextAreaElement>(null)

  React.useEffect(() => {
    setDraft(content)
  }, [content])

  React.useEffect(() => {
    if (editing && textareaRef.current) {
      textareaRef.current.focus()
      textareaRef.current.selectionStart = textareaRef.current.value.length
    }
  }, [editing])

  const handleSave = () => {
    setEditing(false)
    if (draft !== content) {
      onChange(draft)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      setDraft(content)
      setEditing(false)
    }
  }

  const isEmpty = !content.trim()

  return (
    <div className="flex flex-col gap-2 rounded-lg border p-4">
      <div className="flex items-center justify-between">
        <h3 className="text-muted-foreground text-xs font-semibold uppercase tracking-wider">
          {heading}
        </h3>
        <div className="flex items-center gap-1">
          {!editing && (
            <Button
              variant="ghost"
              size="sm"
              className="text-muted-foreground h-7 px-2 text-xs"
              onClick={() =>
                toast.info(`AI generating ${heading.toLowerCase()}...`)
              }
            >
              <Sparkles className="size-3.5" />
              AI Assist
            </Button>
          )}
          {!editing && (
            <Button
              variant="ghost"
              size="sm"
              className="text-muted-foreground h-7 px-2 text-xs"
              onClick={() => setEditing(true)}
            >
              <Pencil className="size-3.5" />
              Edit
            </Button>
          )}
        </div>
      </div>

      {editing ? (
        <Textarea
          ref={textareaRef}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onBlur={handleSave}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className="min-h-[120px] text-sm leading-relaxed"
        />
      ) : isEmpty ? (
        <p
          className="text-muted-foreground cursor-pointer text-sm italic"
          onClick={() => setEditing(true)}
        >
          {placeholder || `Click Edit to add ${heading.toLowerCase()}...`}
        </p>
      ) : (
        <div className="flex flex-col gap-2">
          {content.split("\n\n").map((paragraph, i) => (
            <p
              key={i}
              className="text-muted-foreground whitespace-pre-wrap text-sm leading-relaxed"
            >
              {paragraph}
            </p>
          ))}
        </div>
      )}

      {evidenceLink && !editing && (
        <div className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
          <span>
            Evidence: {evidenceLink.sources} sources, {evidenceLink.insights}{" "}
            insights
          </span>
          <Button
            variant="link"
            size="sm"
            className="h-auto p-0 text-xs"
            onClick={() => toast.info("Navigating to opportunity evidence...")}
          >
            View <ArrowRight className="size-3" />
          </Button>
        </div>
      )}
    </div>
  )
}
