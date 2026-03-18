"use client"

import * as React from "react"
import { ArrowLeft, Columns2 } from "lucide-react"

import { useIsMobile } from "@/hooks/use-mobile"
import { Button } from "@/components/ui/button"
import { OpportunityList } from "@/components/opportunities/opportunity-list"
import { OpportunityDetail } from "@/components/opportunities/opportunity-detail"
import { OpportunityComparison } from "@/components/opportunities/opportunity-comparison"
import { mockOpportunities } from "@/lib/opportunities-schema"

const IMPACT_ORDER = { high: 3, medium: 2, low: 1 }
const EFFORT_ORDER = { low: 3, medium: 2, high: 1 }

export default function OpportunitiesPage() {
  const isMobile = useIsMobile()
  const [selectedId, setSelectedId] = React.useState<number | null>(
    mockOpportunities[0]?.id ?? null
  )
  const [filter, setFilter] = React.useState("all")
  const [sort, setSort] = React.useState("recommended")
  const [compareMode, setCompareMode] = React.useState(false)
  const [compareIds, setCompareIds] = React.useState<Set<number>>(new Set())
  // Mobile: track whether showing list or detail
  const [mobileView, setMobileView] = React.useState<"list" | "detail">(
    "list"
  )

  // Filter pipeline
  const filteredData = React.useMemo(() => {
    let results = [...mockOpportunities]

    switch (filter) {
      case "all":
        results = results.filter((o) => o.status !== "dismissed")
        break
      case "high_confidence":
        results = results.filter(
          (o) => o.confidence > 80 && o.status !== "dismissed"
        )
        break
      case "new":
        results = results.filter((o) => o.status === "new")
        break
      case "has_spec":
        results = results.filter(
          (o) => o.specId != null && o.status !== "dismissed"
        )
        break
      case "dismissed":
        results = results.filter((o) => o.status === "dismissed")
        break
    }

    // Sort
    results.sort((a, b) => {
      switch (sort) {
        case "confidence":
          return b.confidence - a.confidence
        case "impact":
          return (
            (IMPACT_ORDER[b.impact] ?? 0) - (IMPACT_ORDER[a.impact] ?? 0)
          )
        case "effort":
          return (
            (EFFORT_ORDER[b.effort] ?? 0) - (EFFORT_ORDER[a.effort] ?? 0)
          )
        case "evidence":
          return b.sourceCount - a.sourceCount
        case "newest":
          return (
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
          )
        default:
          // Recommended: weighted combo of confidence, impact, evidence
          const scoreA =
            a.confidence * 0.4 +
            (IMPACT_ORDER[a.impact] ?? 0) * 15 +
            a.sourceCount * 3
          const scoreB =
            b.confidence * 0.4 +
            (IMPACT_ORDER[b.impact] ?? 0) * 15 +
            b.sourceCount * 3
          return scoreB - scoreA
      }
    })

    return results
  }, [filter, sort])

  const selectedOpportunity = mockOpportunities.find(
    (o) => o.id === selectedId
  )

  const handleSelect = React.useCallback(
    (id: number) => {
      setSelectedId(id)
      if (isMobile) {
        setMobileView("detail")
      }
    },
    [isMobile]
  )

  const handleSelectRelated = React.useCallback(
    (id: number) => {
      setSelectedId(id)
      // If the related opportunity is dismissed and we're not in dismissed filter, switch
      const opp = mockOpportunities.find((o) => o.id === id)
      if (opp?.status === "dismissed" && filter !== "dismissed") {
        setFilter("all")
      }
    },
    [filter]
  )

  const handleCompareModeChange = React.useCallback((on: boolean) => {
    setCompareMode(on)
    if (!on) setCompareIds(new Set())
  }, [])

  const handleCompareToggle = React.useCallback((id: number) => {
    setCompareIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else if (next.size < 3) {
        next.add(id)
      }
      return next
    })
  }, [])

  const comparedOpportunities = React.useMemo(
    () => mockOpportunities.filter((o) => compareIds.has(o.id)),
    [compareIds]
  )

  const totalInsights = mockOpportunities.reduce(
    (sum, o) => sum + o.insightCount,
    0
  )
  const totalSources = new Set(
    mockOpportunities.flatMap((o) => o.evidence.map((e) => e.sourceId))
  ).size

  // Mobile: show either list or detail
  if (isMobile) {
    return (
      <div className="flex flex-1 flex-col overflow-hidden">
        {mobileView === "list" ? (
          <>
            <div className="flex-1 overflow-hidden">
              <OpportunityList
                opportunities={filteredData}
                selectedId={selectedId}
                onSelect={handleSelect}
                filter={filter}
                onFilterChange={setFilter}
                sort={sort}
                onSortChange={setSort}
                insightCount={totalInsights}
                sourceCount={totalSources}
                compareMode={compareMode}
                compareIds={compareIds}
                onCompareModeChange={handleCompareModeChange}
                onCompareToggle={handleCompareToggle}
              />
            </div>
            {compareMode && compareIds.size >= 2 && (
              <div className="border-t bg-background p-3">
                <Button
                  className="w-full"
                  size="sm"
                  onClick={() => setMobileView("detail")}
                >
                  <Columns2 className="size-4" />
                  Compare {compareIds.size} opportunities
                </Button>
              </div>
            )}
          </>
        ) : (
          <>
            <div className="border-b p-3">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setMobileView("list")}
              >
                <ArrowLeft className="size-4" />
                Back to list
              </Button>
            </div>
            <div className="flex-1 overflow-y-auto">
              {compareMode ? (
                <OpportunityComparison opportunities={comparedOpportunities} />
              ) : (
                <OpportunityDetail
                  opportunity={selectedOpportunity ?? null}
                  onSelectRelated={handleSelectRelated}
                />
              )}
            </div>
          </>
        )}
      </div>
    )
  }

  // Desktop: split view
  return (
    <div className="flex flex-1 overflow-hidden">
      {/* Left panel */}
      <div className="h-full w-[340px] shrink-0 overflow-hidden border-r">
        <OpportunityList
          opportunities={filteredData}
          selectedId={selectedId}
          onSelect={handleSelect}
          filter={filter}
          onFilterChange={setFilter}
          sort={sort}
          onSortChange={setSort}
          insightCount={totalInsights}
          sourceCount={totalSources}
          compareMode={compareMode}
          compareIds={compareIds}
          onCompareModeChange={handleCompareModeChange}
          onCompareToggle={handleCompareToggle}
        />
      </div>

      {/* Right panel */}
      <div className="h-full flex-1 overflow-y-auto">
        {compareMode ? (
          <OpportunityComparison opportunities={comparedOpportunities} />
        ) : (
          <OpportunityDetail
            opportunity={selectedOpportunity ?? null}
            onSelectRelated={handleSelectRelated}
          />
        )}
      </div>
    </div>
  )
}
