"use client"

import * as React from "react"
import { IconLoader } from "@tabler/icons-react"
import { AlertTriangle, Check, Columns2, Sparkles } from "lucide-react"
import { toast } from "sonner"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  type Opportunity,
  confidenceBadgeClass,
  impactBadgeClass,
  effortBadgeClass,
  statusDotClass,
  statusLabel,
  FILTER_OPTIONS,
  SORT_OPTIONS,
} from "@/lib/opportunities-schema"

type AnalysisStep = "idle" | "confirming" | "processing" | "complete"

const PROCESSING_STEPS = [
  "Clustering insights by theme...",
  "Synthesizing opportunities...",
  "Ranking and scoring...",
]

// Simulated post-analysis badge assignments
const ANALYSIS_BADGES: Record<number, "new" | "updated"> = {
  1: "updated",
  2: "updated",
  3: "updated",
  4: "new",
  5: "new",
  6: "updated", // mapped from mock data but simulated
}

const REMOVED_ITEMS = [
  {
    title: "API Rate Limit & Developer Experience",
    reason: "Evidence no longer supports this as a standalone opportunity",
  },
]

export function OpportunityList({
  opportunities,
  selectedId,
  onSelect,
  filter,
  onFilterChange,
  sort,
  onSortChange,
  insightCount,
  sourceCount,
  compareMode,
  compareIds,
  onCompareModeChange,
  onCompareToggle,
}: {
  opportunities: Opportunity[]
  selectedId: number | null
  onSelect: (id: number) => void
  filter: string
  onFilterChange: (filter: string) => void
  sort: string
  onSortChange: (sort: string) => void
  insightCount: number
  sourceCount: number
  compareMode: boolean
  compareIds: Set<number>
  onCompareModeChange: (on: boolean) => void
  onCompareToggle: (id: number) => void
}) {
  const [analysisStep, setAnalysisStep] = React.useState<AnalysisStep>("idle")
  const [processingStep, setProcessingStep] = React.useState(0)
  const [showBadges, setShowBadges] = React.useState(false)
  const timersRef = React.useRef<ReturnType<typeof setTimeout>[]>([])

  const activeCount = opportunities.filter(
    (o) => o.status !== "dismissed"
  ).length

  const handleReanalyzeClick = () => {
    setAnalysisStep("confirming")
  }

  const handleConfirm = () => {
    setAnalysisStep("processing")
    setProcessingStep(0)

    const t1 = setTimeout(() => setProcessingStep(1), 1200)
    const t2 = setTimeout(() => setProcessingStep(2), 2400)
    const t3 = setTimeout(() => {
      setAnalysisStep("complete")
      setShowBadges(true)
      toast.success(
        "Analysis complete — 7 opportunities found (2 new, 3 updated, 1 merged, 1 removed)"
      )
    }, 3600)

    timersRef.current = [t1, t2, t3]
  }

  const handleDismissOverlay = () => {
    setAnalysisStep("idle")
    // Keep badges visible for a while, then fade them
    setTimeout(() => setShowBadges(false), 15000)
  }

  React.useEffect(() => {
    return () => {
      timersRef.current.forEach(clearTimeout)
    }
  }, [])

  return (
    <div className="relative flex h-full flex-col overflow-hidden">
      {/* Header */}
      <div className="border-b p-4">
        <div className="flex items-center gap-2">
          <h2 className="text-lg font-semibold">Opportunities</h2>
          <Badge variant="secondary" className="text-xs">
            {activeCount} active
          </Badge>
        </div>
        <div className="mt-2 flex items-center gap-1.5">
          <Button
            size="sm"
            variant={compareMode ? "default" : "outline"}
            onClick={() => onCompareModeChange(!compareMode)}
          >
            <Columns2 className="size-4" />
            Compare
          </Button>
          <Button
            size="sm"
            onClick={handleReanalyzeClick}
            disabled={analysisStep === "processing"}
          >
            <Sparkles className="size-4" />
            Re-analyze
          </Button>
        </div>
      </div>

      {/* Filter pills */}
      <div className="flex gap-1.5 overflow-x-auto border-b px-4 py-3">
        {FILTER_OPTIONS.map((opt) => (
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

      {/* Sort */}
      <div className="border-b px-4 py-2">
        <Select value={sort} onValueChange={onSortChange}>
          <SelectTrigger size="sm" className="w-full">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            {SORT_OPTIONS.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Scrollable List */}
      <div className="flex-1 overflow-y-auto">
        {opportunities.length === 0 ? (
          <div className="flex items-center justify-center p-8">
            <p className="text-muted-foreground text-sm">
              No opportunities match this filter.
            </p>
          </div>
        ) : (
          <>
            {opportunities.map((opp) => (
              <div
                key={opp.id}
                role="button"
                tabIndex={0}
                className={`flex w-full cursor-pointer flex-col gap-2 border-b px-4 py-3 text-left transition-colors hover:bg-sidebar-accent/50 ${
                  selectedId === opp.id && !compareMode
                    ? "border-l-2 border-l-sidebar-ring bg-sidebar-accent text-sidebar-accent-foreground"
                    : compareIds.has(opp.id)
                      ? "border-l-2 border-l-sidebar-ring bg-sidebar-accent/30"
                      : "border-l-2 border-l-transparent"
                }`}
                onClick={() => {
                  if (compareMode) {
                    onCompareToggle(opp.id)
                  } else {
                    onSelect(opp.id)
                  }
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault()
                    if (compareMode) {
                      onCompareToggle(opp.id)
                    } else {
                      onSelect(opp.id)
                    }
                  }
                }}
              >
                {/* Title + Confidence + Analysis Badge */}
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    {compareMode && (
                      <Checkbox
                        checked={compareIds.has(opp.id)}
                        onCheckedChange={() => onCompareToggle(opp.id)}
                        onClick={(e) => e.stopPropagation()}
                        className="shrink-0"
                        disabled={
                          !compareIds.has(opp.id) && compareIds.size >= 3
                        }
                      />
                    )}
                    <p className="text-sm font-medium leading-snug line-clamp-2">
                      {opp.title}
                    </p>
                    {showBadges && ANALYSIS_BADGES[opp.id] === "new" && (
                      <Badge className="shrink-0 bg-blue-500/15 text-blue-600 text-xs px-1 py-0 dark:text-blue-400">
                        New
                      </Badge>
                    )}
                    {showBadges && ANALYSIS_BADGES[opp.id] === "updated" && (
                      <Badge className="shrink-0 bg-amber-500/15 text-amber-600 text-xs px-1 py-0 dark:text-amber-400">
                        Updated
                      </Badge>
                    )}
                  </div>
                  <Badge
                    variant="secondary"
                    className={`shrink-0 text-xs ${confidenceBadgeClass(opp.confidence)}`}
                  >
                    {opp.confidence}%
                  </Badge>
                </div>

                {/* Metadata */}
                <div className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
                  <span>{opp.sourceCount} sources</span>
                  <span className="opacity-40">|</span>
                  <span>
                    Impact:{" "}
                    <Badge
                      variant="secondary"
                      className={`text-xs px-1 py-0 ${impactBadgeClass(opp.impact)}`}
                    >
                      {opp.impact}
                    </Badge>
                  </span>
                  <span className="opacity-40">|</span>
                  <span>
                    Effort:{" "}
                    <Badge
                      variant="secondary"
                      className={`text-xs px-1 py-0 ${effortBadgeClass(opp.effort)}`}
                    >
                      {opp.effort}
                    </Badge>
                  </span>
                </div>

                {/* Status */}
                <div className="flex items-center gap-1.5">
                  <span
                    className={`size-2 rounded-full ${statusDotClass(opp.status)}`}
                  />
                  <span className="text-muted-foreground text-xs">
                    {statusLabel(opp.status)}
                  </span>
                </div>
              </div>
            ))}

            {/* Removed section (visible briefly after re-analysis) */}
            {showBadges && REMOVED_ITEMS.length > 0 && (
              <div className="border-t bg-muted/30 px-4 py-3">
                <p className="text-muted-foreground mb-2 text-xs font-medium uppercase tracking-wider">
                  Removed
                </p>
                {REMOVED_ITEMS.map((item, i) => (
                  <div
                    key={i}
                    className="flex flex-col gap-0.5 py-1.5 text-xs text-muted-foreground"
                  >
                    <span className="line-through">{item.title}</span>
                    <span className="text-[11px] italic">{item.reason}</span>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>

      {/* Re-analysis Overlay */}
      {analysisStep !== "idle" && (
        <div className="absolute inset-0 z-10 flex flex-col bg-background/95 backdrop-blur-sm">
          {/* Confirming */}
          {analysisStep === "confirming" && (
            <div className="flex flex-1 flex-col items-center justify-center gap-4 p-6">
              <AlertTriangle className="size-8 text-amber-600 dark:text-amber-400" />
              <div className="text-center">
                <p className="text-sm font-medium">
                  Re-analyze all opportunities?
                </p>
                <p className="text-muted-foreground mt-1 text-xs leading-relaxed">
                  This will process all {insightCount} insights and may update,
                  merge, or remove existing opportunities. Specs linked to
                  existing opportunities will be preserved. Dismissed
                  opportunities will stay dismissed.
                </p>
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setAnalysisStep("idle")}
                >
                  Cancel
                </Button>
                <Button size="sm" onClick={handleConfirm}>
                  <Sparkles className="size-4" />
                  Re-analyze
                </Button>
              </div>
            </div>
          )}

          {/* Processing */}
          {analysisStep === "processing" && (
            <div className="flex flex-1 flex-col items-center justify-center gap-6 p-6">
              <div className="text-center">
                <p className="text-sm font-medium">
                  Analyzing {insightCount} insights across {sourceCount}{" "}
                  sources...
                </p>
                <p className="text-muted-foreground mt-1 text-xs">
                  Usually takes 30-60 seconds
                </p>
              </div>
              <div className="flex w-full max-w-[240px] flex-col gap-3">
                {PROCESSING_STEPS.map((label, i) => (
                  <div key={i} className="flex items-center gap-3">
                    {i < processingStep ? (
                      <Check className="size-4 shrink-0 text-emerald-500" />
                    ) : i === processingStep ? (
                      <IconLoader className="size-4 shrink-0 animate-spin" />
                    ) : (
                      <div className="size-4 shrink-0 rounded-full border" />
                    )}
                    <span
                      className={`text-xs ${
                        i <= processingStep
                          ? "text-foreground"
                          : "text-muted-foreground"
                      }`}
                    >
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Complete */}
          {analysisStep === "complete" && (
            <div className="flex flex-1 flex-col items-center justify-center gap-4 p-6">
              <Check className="size-8 text-emerald-500" />
              <div className="text-center">
                <p className="text-sm font-medium">Analysis complete</p>
                <p className="text-muted-foreground mt-1 text-xs">
                  7 opportunities found (2 new, 3 updated, 1 merged, 1 removed)
                </p>
              </div>
              <Button size="sm" variant="outline" onClick={handleDismissOverlay}>
                View results
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
