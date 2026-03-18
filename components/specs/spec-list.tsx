"use client"

import { FilePlus } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  type Spec,
  statusBadgeClass,
  formatRelativeDate,
  SPEC_FILTER_OPTIONS,
} from "@/lib/specs-schema"

export function SpecList({
  specs,
  selectedId,
  onSelect,
  filter,
  onFilterChange,
  onNewSpec,
}: {
  specs: Spec[]
  selectedId: number | null
  onSelect: (id: number) => void
  filter: string
  onFilterChange: (filter: string) => void
  onNewSpec: () => void
}) {
  return (
    <div className="relative flex h-full flex-col overflow-hidden">
      {/* Header */}
      <div className="border-b p-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Specs</h2>
          <Button size="sm" onClick={onNewSpec}>
            <FilePlus className="size-4" />
            New Spec
          </Button>
        </div>
      </div>

      {/* Filter pills */}
      <div className="flex gap-1.5 overflow-x-auto border-b px-4 py-3">
        {SPEC_FILTER_OPTIONS.map((opt) => (
          <Button
            key={opt.value}
            variant={filter === opt.value ? "default" : "outline"}
            size="sm"
            className="shrink-0 text-xs"
            onClick={() => onFilterChange(opt.value)}
          >
            {opt.label}
          </Button>
        ))}
      </div>

      {/* Scrollable List */}
      <div className="flex-1 overflow-y-auto">
        {specs.length === 0 ? (
          <div className="flex items-center justify-center p-8">
            <p className="text-muted-foreground text-sm">
              No specs match this filter.
            </p>
          </div>
        ) : (
          specs.map((spec) => (
            <div
              key={spec.id}
              role="button"
              tabIndex={0}
              className={`flex w-full cursor-pointer flex-col gap-1.5 border-b px-4 py-3 text-left transition-colors hover:bg-sidebar-accent/50 ${
                selectedId === spec.id
                  ? "border-l-2 border-l-sidebar-ring bg-sidebar-accent text-sidebar-accent-foreground"
                  : "border-l-2 border-l-transparent"
              }`}
              onClick={() => onSelect(spec.id)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault()
                  onSelect(spec.id)
                }
              }}
            >
              <p className="text-sm font-medium leading-snug line-clamp-2">
                {spec.title}
              </p>
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <Badge
                  variant="secondary"
                  className={`text-xs px-1.5 py-0 ${statusBadgeClass(spec.status)}`}
                >
                  {spec.status === "draft"
                    ? "Draft"
                    : spec.status === "final"
                      ? "Final"
                      : "Archived"}
                </Badge>
                <span className="opacity-40">·</span>
                <span>{formatRelativeDate(spec.updatedAt)}</span>
                <span className="opacity-40">·</span>
                <span>v{spec.version}</span>
              </div>
              <p className="text-muted-foreground text-xs">
                {spec.opportunityId
                  ? `from Opportunity #${spec.opportunityId}`
                  : "Manual"}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
