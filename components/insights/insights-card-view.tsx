"use client"

import {
  Minus,
  ThumbsDown,
  ThumbsUp,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  type Insight,
  categoryBadgeClass,
  categoryLabel,
  confidenceBadgeClass,
} from "@/lib/insights-schema"

function sentimentIcon(sentiment: string) {
  switch (sentiment) {
    case "positive":
      return <ThumbsUp className="size-3.5 text-emerald-600 dark:text-emerald-400" />
    case "negative":
      return <ThumbsDown className="size-3.5 text-red-600 dark:text-red-400" />
    default:
      return <Minus className="text-muted-foreground size-3.5" />
  }
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  })
}

export function InsightsCardView({
  data,
  selected,
  onSelect,
  onInsightClick,
  totalCount,
  onLoadMore,
}: {
  data: Insight[]
  selected: Set<number>
  onSelect: (id: number, checked: boolean) => void
  onInsightClick: (insight: Insight) => void
  totalCount: number
  onLoadMore: () => void
}) {
  const hasMore = data.length < totalCount

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {data.map((insight) => (
          <div
            key={insight.id}
            className="group relative flex cursor-pointer flex-col gap-3 rounded-lg border p-4 transition-colors hover:bg-muted/50"
            onClick={() => onInsightClick(insight)}
          >
            {/* Checkbox */}
            <div
              className="absolute right-3 top-3"
              onClick={(e) => e.stopPropagation()}
            >
              <Checkbox
                checked={selected.has(insight.id)}
                onCheckedChange={(checked) =>
                  onSelect(insight.id, !!checked)
                }
                aria-label={`Select ${insight.title}`}
              />
            </div>

            {/* Top: Category + Sentiment */}
            <div className="flex items-center gap-2 pr-8">
              <Badge
                variant="secondary"
                className={categoryBadgeClass(insight.category)}
              >
                {categoryLabel(insight.category)}
              </Badge>
              {sentimentIcon(insight.sentiment)}
            </div>

            {/* Title */}
            <p className="text-sm font-medium leading-snug">
              {insight.title}
            </p>

            {/* Quote */}
            <p className="text-muted-foreground text-sm italic line-clamp-2">
              &ldquo;{insight.quote}&rdquo;
            </p>

            {/* Footer: Source, Tags, Confidence, Date */}
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="text-muted-foreground">
                {insight.source.name}
              </span>
              <span className="text-muted-foreground/50">|</span>
              <Badge
                variant="secondary"
                className={`text-xs ${confidenceBadgeClass(insight.confidence)}`}
              >
                {insight.confidence}%
              </Badge>
              <span className="text-muted-foreground/50">|</span>
              <span className="text-muted-foreground">
                {formatDate(insight.createdAt)}
              </span>
            </div>

            {/* Tags */}
            {insight.tags.length > 0 && (
              <div className="flex flex-wrap gap-1">
                {insight.tags.slice(0, 3).map((tag) => (
                  <Badge
                    key={tag}
                    variant="outline"
                    className="text-muted-foreground text-xs"
                  >
                    {tag}
                  </Badge>
                ))}
                {insight.tags.length > 3 && (
                  <Badge
                    variant="outline"
                    className="text-muted-foreground text-xs"
                  >
                    +{insight.tags.length - 3}
                  </Badge>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      {data.length === 0 && (
        <div className="flex flex-col items-center justify-center gap-2 py-12">
          <p className="text-muted-foreground text-sm">
            No insights found.
          </p>
        </div>
      )}

      {hasMore && (
        <div className="flex justify-center">
          <Button variant="outline" onClick={onLoadMore}>
            Load More ({totalCount - data.length} remaining)
          </Button>
        </div>
      )}
    </div>
  )
}
