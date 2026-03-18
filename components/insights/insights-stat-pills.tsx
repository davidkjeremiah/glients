"use client"

import {
  AlertTriangle,
  Lightbulb,
  MessageSquare,
  HelpCircle,
  TrendingDown,
  ThumbsUp,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { type Insight, INSIGHT_CATEGORIES } from "@/lib/insights-schema"

const categoryIcons: Record<string, React.ReactNode> = {
  pain_point: <AlertTriangle className="size-3.5" />,
  feature_request: <Lightbulb className="size-3.5" />,
  praise: <ThumbsUp className="size-3.5" />,
  question: <HelpCircle className="size-3.5" />,
  churn_signal: <TrendingDown className="size-3.5" />,
}

export function InsightsStatPills({
  data,
  activeCategory,
  onCategoryChange,
}: {
  data: Insight[]
  activeCategory: string
  onCategoryChange: (category: string) => void
}) {
  const counts = data.reduce(
    (acc, insight) => {
      acc[insight.category] = (acc[insight.category] || 0) + 1
      return acc
    },
    {} as Record<string, number>
  )

  return (
    <div className="flex gap-2 overflow-x-auto pb-1">
      <Button
        variant={activeCategory === "all" ? "default" : "outline"}
        size="sm"
        onClick={() => onCategoryChange("all")}
      >
        <MessageSquare className="size-3.5" />
        All
        <span className="text-xs opacity-70">{data.length}</span>
      </Button>
      {INSIGHT_CATEGORIES.map((cat) => (
        <Button
          key={cat.value}
          variant={activeCategory === cat.value ? "default" : "outline"}
          size="sm"
          onClick={() => onCategoryChange(cat.value)}
          className="shrink-0"
        >
          {categoryIcons[cat.value]}
          {cat.label}
          <span className="text-xs opacity-70">{counts[cat.value] ?? 0}</span>
        </Button>
      ))}
    </div>
  )
}
