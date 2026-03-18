"use client"

import * as React from "react"
import Link from "next/link"
import {
  ArrowRight,
  ChevronDown,
  ClipboardCopy,
  Download,
  FileText,
  MoreHorizontal,
  Send,
  Sparkles,
} from "lucide-react"
import { toast } from "sonner"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { SpecSectionEditor } from "@/components/specs/spec-section-editor"
import { UserStoriesEditor } from "@/components/specs/user-stories-editor"
import { AcceptanceCriteriaEditor } from "@/components/specs/acceptance-criteria-editor"
import { OpenQuestionsEditor } from "@/components/specs/open-questions-editor"
import { VersionHistoryDrawer } from "@/components/specs/version-history-drawer"
import {
  type Spec,
  type SpecStatus,
  SPEC_STATUSES,
  statusBadgeClass,
  formatRelativeDate,
  buildSpecMarkdown,
  buildCursorPrompt,
  buildClaudeCodeTask,
} from "@/lib/specs-schema"

export function SpecDetail({
  spec,
  onUpdate,
  isNew,
}: {
  spec: Spec | null
  onUpdate: (spec: Spec) => void
  isNew: boolean
}) {
  const [editingTitle, setEditingTitle] = React.useState(false)
  const [titleDraft, setTitleDraft] = React.useState("")
  const [versionDrawerOpen, setVersionDrawerOpen] = React.useState(false)
  const titleInputRef = React.useRef<HTMLInputElement>(null)

  React.useEffect(() => {
    setEditingTitle(false)
  }, [spec?.id])

  React.useEffect(() => {
    if (editingTitle && titleInputRef.current) {
      titleInputRef.current.focus()
      titleInputRef.current.select()
    }
  }, [editingTitle])

  if (!spec) {
    return (
      <div className="flex h-full items-center justify-center p-8">
        <p className="text-muted-foreground text-sm">
          Select a spec to view details or create a new one.
        </p>
      </div>
    )
  }

  const update = (partial: Partial<Spec>) => {
    onUpdate({ ...spec, ...partial, updatedAt: new Date().toISOString() })
  }

  const handleTitleSave = () => {
    setEditingTitle(false)
    const trimmed = titleDraft.trim()
    if (trimmed && trimmed !== spec.title) {
      update({ title: trimmed })
    }
  }

  const handleExportMd = () => {
    const md = buildSpecMarkdown(spec)
    const blob = new Blob([md], { type: "text/markdown" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `${spec.title.toLowerCase().replace(/\s+/g, "-")}.md`
    a.click()
    URL.revokeObjectURL(url)
    toast.success("Exported as Markdown")
  }

  const handleCopy = async () => {
    const md = buildSpecMarkdown(spec)
    await navigator.clipboard.writeText(md)
    toast.success("Copied to clipboard")
  }

  const handleRegenerate = () => {
    if (!spec.opportunityId) {
      toast.info("This spec is not linked to an opportunity. Nothing to regenerate from.")
      return
    }
    toast.success(
      `Regenerating spec from Opportunity #${spec.opportunityId}... This will create v${spec.version + 1}.`
    )
  }

  return (
    <div className="flex h-full flex-col overflow-y-auto">
      <div className="flex flex-col gap-6 p-6">
        {/* Top Bar */}
        <div className="flex flex-col gap-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Feature Spec
          </p>

          {/* Title */}
          {editingTitle ? (
            <Input
              ref={titleInputRef}
              value={titleDraft}
              onChange={(e) => setTitleDraft(e.target.value)}
              onBlur={handleTitleSave}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleTitleSave()
                if (e.key === "Escape") setEditingTitle(false)
              }}
              className="text-2xl font-semibold"
            />
          ) : (
            <h1
              className="cursor-pointer text-2xl font-semibold tracking-tight hover:text-muted-foreground"
              onClick={() => {
                setTitleDraft(spec.title)
                setEditingTitle(true)
              }}
            >
              {spec.title}
            </h1>
          )}

          {/* Metadata row */}
          <div className="flex flex-wrap items-center gap-3">
            <Select
              value={spec.status}
              onValueChange={(val) =>
                update({ status: val as SpecStatus })
              }
            >
              <SelectTrigger className="h-7 w-auto gap-1.5 text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {SPEC_STATUSES.map((s) => (
                  <SelectItem key={s.value} value={s.value}>
                    <Badge
                      variant="secondary"
                      className={`text-xs ${statusBadgeClass(s.value)}`}
                    >
                      {s.label}
                    </Badge>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <button
              type="button"
              className="text-xs text-muted-foreground hover:text-foreground"
              onClick={() => setVersionDrawerOpen(true)}
            >
              v{spec.version}
            </button>

            <span className="text-xs text-muted-foreground">
              Last edited: {formatRelativeDate(spec.updatedAt)}
            </span>
          </div>

          {/* Action buttons */}
          <div className="flex flex-wrap gap-2">
            <Button size="sm" onClick={handleRegenerate}>
              <Sparkles className="size-4" />
              Regenerate
            </Button>

            {/* Export dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm">
                  <Download className="size-4" />
                  Export
                  <ChevronDown className="size-3" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-48">
                <DropdownMenuItem onClick={handleExportMd}>
                  <FileText className="size-4" />
                  Export as .md
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() =>
                    toast.info("DOCX export coming soon.")
                  }
                >
                  <FileText className="size-4" />
                  Export as .docx (PRD)
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleCopy}>
                  <ClipboardCopy className="size-4" />
                  Copy to clipboard
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Push to dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm">
                  <Send className="size-4" />
                  Push to
                  <ChevronDown className="size-3" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-52">
                <DropdownMenuLabel className="text-xs text-muted-foreground">
                  Copy as prompt
                </DropdownMenuLabel>
                <DropdownMenuItem
                  onClick={async () => {
                    await navigator.clipboard.writeText(
                      buildCursorPrompt(spec)
                    )
                    toast.success("Copied as Cursor prompt")
                  }}
                >
                  Copy as Cursor prompt
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={async () => {
                    await navigator.clipboard.writeText(
                      buildClaudeCodeTask(spec)
                    )
                    toast.success("Copied as Claude Code task")
                  }}
                >
                  Copy as Claude Code task
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuLabel className="text-xs text-muted-foreground">
                  Direct push
                </DropdownMenuLabel>
                <DropdownMenuItem disabled>
                  Linear
                  <span className="ml-auto text-xs text-muted-foreground">
                    Soon
                  </span>
                </DropdownMenuItem>
                <DropdownMenuItem disabled>
                  Jira
                  <span className="ml-auto text-xs text-muted-foreground">
                    Soon
                  </span>
                </DropdownMenuItem>
                <DropdownMenuItem disabled>
                  Notion
                  <span className="ml-auto text-xs text-muted-foreground">
                    Soon
                  </span>
                </DropdownMenuItem>
                <DropdownMenuItem disabled>
                  GitHub
                  <span className="ml-auto text-xs text-muted-foreground">
                    Soon
                  </span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* More dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm">
                  <MoreHorizontal className="size-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-44">
                <DropdownMenuItem
                  onClick={() => toast.success("Spec duplicated")}
                >
                  Duplicate spec
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() =>
                    update({ status: "archived" as SpecStatus })
                  }
                >
                  Archive
                </DropdownMenuItem>
                <DropdownMenuItem
                  className="text-red-600 dark:text-red-400"
                  onClick={() => toast.success("Spec deleted")}
                >
                  Delete
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        <Separator />

        {/* Section 1: Problem Statement */}
        <SpecSectionEditor
          heading="Problem Statement"
          content={spec.problemStatement}
          onChange={(val) => update({ problemStatement: val })}
          evidenceLink={
            spec.opportunityId
              ? {
                  sources: spec.opportunitySourceCount ?? 0,
                  insights: Math.round(
                    (spec.opportunitySourceCount ?? 0) * 1.5
                  ),
                }
              : undefined
          }
          placeholder={
            isNew
              ? "What user problem does this feature solve? Describe the pain point and who experiences it."
              : undefined
          }
        />

        {/* Section 2: Proposed Solution */}
        <SpecSectionEditor
          heading="Proposed Solution"
          content={spec.proposedSolution}
          onChange={(val) => update({ proposedSolution: val })}
          placeholder={
            isNew
              ? "What will you build to solve this? Describe the feature at a high level without implementation details."
              : undefined
          }
        />

        {/* Section 3: User Stories */}
        <UserStoriesEditor
          stories={spec.userStories}
          onChange={(stories) => update({ userStories: stories })}
        />

        {/* Section 4: Acceptance Criteria */}
        <AcceptanceCriteriaEditor
          criteria={spec.acceptanceCriteria}
          onChange={(criteria) => update({ acceptanceCriteria: criteria })}
        />

        {/* Section 5: Data Model Changes */}
        <SpecSectionEditor
          heading="Data Model Changes"
          content={spec.dataModelChanges}
          onChange={(val) => update({ dataModelChanges: val })}
          placeholder={
            isNew
              ? "Data model changes will depend on current schema. Review with engineering."
              : undefined
          }
        />

        {/* Section 6: Implementation Notes */}
        <SpecSectionEditor
          heading="Implementation Notes"
          content={spec.implementationNotes}
          onChange={(val) => update({ implementationNotes: val })}
          placeholder={
            isNew
              ? "Suggested technical approach and considerations for the engineering team."
              : undefined
          }
        />

        {/* Section 7: Open Questions */}
        <OpenQuestionsEditor
          questions={spec.openQuestions}
          onChange={(questions) => update({ openQuestions: questions })}
        />

        <Separator />

        {/* Section 8: Origin Card */}
        <div className="rounded-lg border bg-muted/30 p-4">
          {spec.opportunityId ? (
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-1.5">
                <Sparkles className="text-muted-foreground size-4" />
                <p className="text-sm font-medium">
                  Generated from Opportunity #{spec.opportunityId} —{" "}
                  {spec.opportunityTitle} ({spec.opportunityConfidence}%
                  confidence, {spec.opportunitySourceCount} sources)
                </p>
              </div>
              <div className="text-muted-foreground text-xs">
                <p>
                  Generated:{" "}
                  {new Date(spec.createdAt).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}{" "}
                  · Model: {spec.generatedModel}
                </p>
                {spec.version > 1 && (
                  <p>
                    Last regenerated:{" "}
                    {new Date(spec.updatedAt).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}{" "}
                    (v{spec.version})
                  </p>
                )}
              </div>
              <div className="mt-1 flex gap-2">
                <Button variant="outline" size="sm" className="text-xs" asChild>
                  <Link href="/opportunities">
                    View Opportunity <ArrowRight className="size-3" />
                  </Link>
                </Button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-1.5">
              <p className="text-muted-foreground text-sm">
                Created manually — not linked to an opportunity.
              </p>
              <p className="text-muted-foreground text-xs">
                Created:{" "}
                {new Date(spec.createdAt).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Version History Drawer */}
      <VersionHistoryDrawer
        open={versionDrawerOpen}
        onOpenChange={setVersionDrawerOpen}
        versions={spec.versions}
        currentVersion={spec.version}
      />
    </div>
  )
}
