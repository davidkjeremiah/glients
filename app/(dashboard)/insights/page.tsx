"use client"

import * as React from "react"
import { IconArchive, IconTrash } from "@tabler/icons-react"
import { Download } from "lucide-react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { InsightsStatPills } from "@/components/insights/insights-stat-pills"
import { InsightsSearchFilters } from "@/components/insights/insights-search-filters"
import { InsightsCardView } from "@/components/insights/insights-card-view"
import { InsightsTableView } from "@/components/insights/insights-table-view"
import { InsightsDetailDrawer } from "@/components/insights/insights-detail-drawer"
import { type Insight, mockInsights } from "@/lib/insights-schema"

export default function InsightsPage() {
  const [activeCategory, setActiveCategory] = React.useState("all")
  const [searchQuery, setSearchQuery] = React.useState("")
  const [statusFilter, setStatusFilter] = React.useState("all")
  const [sentimentFilter, setSentimentFilter] = React.useState("all")
  const [sortBy, setSortBy] = React.useState("newest")
  const [viewMode, setViewMode] = React.useState<"card" | "table">("card")
  const [selectedInsight, setSelectedInsight] =
    React.useState<Insight | null>(null)
  const [drawerOpen, setDrawerOpen] = React.useState(false)
  const [loadCount, setLoadCount] = React.useState(12)
  const [selectedIds, setSelectedIds] = React.useState<Set<number>>(
    new Set()
  )

  // Filtering + sorting pipeline
  const filteredData = React.useMemo(() => {
    let results = [...mockInsights]

    // Category filter
    if (activeCategory !== "all") {
      results = results.filter((i) => i.category === activeCategory)
    }

    // Status filter
    if (statusFilter !== "all") {
      results = results.filter((i) => i.status === statusFilter)
    }

    // Sentiment filter
    if (sentimentFilter !== "all") {
      results = results.filter((i) => i.sentiment === sentimentFilter)
    }

    // Search
    if (searchQuery) {
      const q = searchQuery.toLowerCase()
      results = results.filter(
        (i) =>
          i.title.toLowerCase().includes(q) ||
          i.quote.toLowerCase().includes(q) ||
          i.tags.some((t) => t.toLowerCase().includes(q))
      )
    }

    // Sort
    results.sort((a, b) => {
      switch (sortBy) {
        case "oldest":
          return (
            new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
          )
        case "confidence_high":
          return b.confidence - a.confidence
        case "confidence_low":
          return a.confidence - b.confidence
        default: // newest
          return (
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
          )
      }
    })

    return results
  }, [activeCategory, statusFilter, sentimentFilter, searchQuery, sortBy])

  // Card view: sliced data for load-more
  const cardData = React.useMemo(
    () => filteredData.slice(0, loadCount),
    [filteredData, loadCount]
  )

  const handleInsightClick = React.useCallback((insight: Insight) => {
    setSelectedInsight(insight)
    setDrawerOpen(true)
  }, [])

  const handleSelect = React.useCallback(
    (id: number, checked: boolean) => {
      setSelectedIds((prev) => {
        const next = new Set(prev)
        if (checked) {
          next.add(id)
        } else {
          next.delete(id)
        }
        return next
      })
    },
    []
  )

  const selectedCount = selectedIds.size

  return (
    <div className="flex flex-1 flex-col gap-6 p-4 pt-0 lg:p-6 lg:pt-0">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Insights</h1>
          <p className="text-muted-foreground text-sm">
            Discover and manage insights extracted from your sources.
          </p>
        </div>
        <Button
          size="sm"
          variant="outline"
          onClick={() => toast.success("Export started")}
        >
          <Download className="size-4" />
          Export
        </Button>
      </div>

      {/* Stat Pills */}
      <InsightsStatPills
        data={mockInsights}
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
      />

      {/* Search + Filters */}
      <InsightsSearchFilters
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        statusFilter={statusFilter}
        onStatusChange={setStatusFilter}
        sentimentFilter={sentimentFilter}
        onSentimentChange={setSentimentFilter}
        sortBy={sortBy}
        onSortChange={setSortBy}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
      />

      {/* Bulk Actions */}
      {selectedCount > 0 && (
        <div className="flex items-center gap-2">
          <span className="text-muted-foreground text-sm">
            {selectedCount} selected
          </span>
          <Button
            variant="outline"
            size="icon"
            className="size-8"
            onClick={() => {
              toast.success(`${selectedCount} insight(s) archived`)
              setSelectedIds(new Set())
            }}
          >
            <IconArchive className="size-4" />
            <span className="sr-only">Archive selected</span>
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="size-8 text-red-600 hover:text-red-600 dark:text-red-400"
            onClick={() => {
              toast.success(`${selectedCount} insight(s) deleted`)
              setSelectedIds(new Set())
            }}
          >
            <IconTrash className="size-4" />
            <span className="sr-only">Delete selected</span>
          </Button>
        </div>
      )}

      {/* Content: Card or Table */}
      {viewMode === "card" ? (
        <InsightsCardView
          data={cardData}
          selected={selectedIds}
          onSelect={handleSelect}
          onInsightClick={handleInsightClick}
          totalCount={filteredData.length}
          onLoadMore={() => setLoadCount((prev) => prev + 12)}
        />
      ) : (
        <InsightsTableView
          data={filteredData}
          onInsightClick={handleInsightClick}
          onSelectionChange={setSelectedIds}
        />
      )}

      {/* Detail Drawer */}
      <InsightsDetailDrawer
        insight={selectedInsight}
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
      />
    </div>
  )
}
