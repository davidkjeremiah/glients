"use client"

import * as React from "react"
import {
  IconChevronDown,
  IconFilter,
  IconLayoutGrid,
  IconList,
} from "@tabler/icons-react"
import { Search, X } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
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
import { INSIGHT_STATUSES, INSIGHT_SENTIMENTS } from "@/lib/insights-schema"

export function InsightsSearchFilters({
  searchQuery,
  onSearchChange,
  statusFilter,
  onStatusChange,
  sentimentFilter,
  onSentimentChange,
  sortBy,
  onSortChange,
  viewMode,
  onViewModeChange,
}: {
  searchQuery: string
  onSearchChange: (query: string) => void
  statusFilter: string
  onStatusChange: (status: string) => void
  sentimentFilter: string
  onSentimentChange: (sentiment: string) => void
  sortBy: string
  onSortChange: (sort: string) => void
  viewMode: "card" | "table"
  onViewModeChange: (mode: "card" | "table") => void
}) {
  const [localSearch, setLocalSearch] = React.useState(searchQuery)

  React.useEffect(() => {
    const timer = setTimeout(() => {
      onSearchChange(localSearch)
    }, 300)
    return () => clearTimeout(timer)
  }, [localSearch, onSearchChange])

  const statusLbl =
    INSIGHT_STATUSES.find((s) => s.value === statusFilter)?.label ??
    "All Statuses"
  const sentimentLbl =
    INSIGHT_SENTIMENTS.find((s) => s.value === sentimentFilter)?.label ??
    "All Sentiments"

  const hasActiveFilters =
    statusFilter !== "all" || sentimentFilter !== "all" || searchQuery !== ""

  return (
    <div className="flex flex-col gap-2">
      {/* Row 1: Search + Filters + Sort + View Toggle */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="text-muted-foreground absolute left-2.5 top-1/2 size-4 -translate-y-1/2" />
          <Input
            placeholder="Search insights..."
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            className="pl-9"
          />
        </div>

        {/* Filters + Sort + View Toggle */}
        <div className="flex items-center gap-2">
          {/* Filter by Status */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm">
                <IconFilter className="size-4" />
                <span className="hidden lg:inline">{statusLbl}</span>
                <span className="lg:hidden">Status</span>
                <IconChevronDown />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-44">
              <DropdownMenuCheckboxItem
                checked={statusFilter === "all"}
                onCheckedChange={() => onStatusChange("all")}
              >
                All
              </DropdownMenuCheckboxItem>
              <DropdownMenuSeparator />
              {INSIGHT_STATUSES.map((s) => (
                <DropdownMenuCheckboxItem
                  key={s.value}
                  checked={statusFilter === s.value}
                  onCheckedChange={() => onStatusChange(s.value)}
                >
                  {s.label}
                </DropdownMenuCheckboxItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Filter by Sentiment */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm">
                <IconFilter className="size-4" />
                <span className="hidden lg:inline">{sentimentLbl}</span>
                <span className="lg:hidden">Sentiment</span>
                <IconChevronDown />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-44">
              <DropdownMenuCheckboxItem
                checked={sentimentFilter === "all"}
                onCheckedChange={() => onSentimentChange("all")}
              >
                All
              </DropdownMenuCheckboxItem>
              <DropdownMenuSeparator />
              {INSIGHT_SENTIMENTS.map((s) => (
                <DropdownMenuCheckboxItem
                  key={s.value}
                  checked={sentimentFilter === s.value}
                  onCheckedChange={() => onSentimentChange(s.value)}
                >
                  {s.label}
                </DropdownMenuCheckboxItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Sort */}
          <Select value={sortBy} onValueChange={onSortChange}>
            <SelectTrigger size="sm" className="w-[140px]">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">Newest</SelectItem>
              <SelectItem value="oldest">Oldest</SelectItem>
              <SelectItem value="confidence_high">
                Highest Confidence
              </SelectItem>
              <SelectItem value="confidence_low">
                Lowest Confidence
              </SelectItem>
            </SelectContent>
          </Select>

          {/* View Toggle */}
          <div className="flex items-center rounded-md border">
            <Button
              variant={viewMode === "card" ? "secondary" : "ghost"}
              size="icon"
              className="size-8 rounded-r-none"
              onClick={() => onViewModeChange("card")}
            >
              <IconLayoutGrid className="size-4" />
              <span className="sr-only">Card view</span>
            </Button>
            <Button
              variant={viewMode === "table" ? "secondary" : "ghost"}
              size="icon"
              className="size-8 rounded-l-none"
              onClick={() => onViewModeChange("table")}
            >
              <IconList className="size-4" />
              <span className="sr-only">Table view</span>
            </Button>
          </div>
        </div>
      </div>

      {/* Row 2: Active filter chips */}
      {hasActiveFilters && (
        <div className="flex flex-wrap items-center gap-1.5">
          {searchQuery && (
            <Badge
              variant="secondary"
              className="cursor-pointer gap-1 pr-1"
              onClick={() => {
                setLocalSearch("")
                onSearchChange("")
              }}
            >
              Search: {searchQuery}
              <X className="size-3" />
            </Badge>
          )}
          {statusFilter !== "all" && (
            <Badge
              variant="secondary"
              className="cursor-pointer gap-1 pr-1"
              onClick={() => onStatusChange("all")}
            >
              Status: {statusLbl}
              <X className="size-3" />
            </Badge>
          )}
          {sentimentFilter !== "all" && (
            <Badge
              variant="secondary"
              className="cursor-pointer gap-1 pr-1"
              onClick={() => onSentimentChange("all")}
            >
              Sentiment: {sentimentLbl}
              <X className="size-3" />
            </Badge>
          )}
        </div>
      )}
    </div>
  )
}
