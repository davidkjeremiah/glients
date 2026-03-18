"use client"

import {
  Frown,
  HelpCircle,
  Meh,
  Smile,
  Zap,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import {
  type Evidence,
  relevanceBadgeClass,
} from "@/lib/opportunities-schema"

const sentimentConfig: Record<
  string,
  { icon: React.ReactNode; label: string }
> = {
  frustrated: {
    icon: <Frown className="size-3.5 text-red-500" />,
    label: "Frustrated",
  },
  neutral: {
    icon: <Meh className="text-muted-foreground size-3.5" />,
    label: "Neutral",
  },
  positive: {
    icon: <Smile className="size-3.5 text-emerald-500" />,
    label: "Positive",
  },
  excited: {
    icon: <Zap className="size-3.5 text-amber-500" />,
    label: "Excited",
  },
  confused: {
    icon: <HelpCircle className="size-3.5 text-blue-500" />,
    label: "Confused",
  },
}

export function EvidenceCard({ evidence }: { evidence: Evidence }) {
  const sentiment = sentimentConfig[evidence.sentiment] ?? sentimentConfig.neutral

  return (
    <div className="flex flex-col gap-2.5 rounded-lg border p-4">
      {/* Quote */}
      <blockquote className="text-sm italic leading-relaxed">
        &ldquo;{evidence.quote}&rdquo;
      </blockquote>

      {/* Source + Sentiment */}
      <div className="flex items-center justify-between text-xs">
        <span className="text-muted-foreground">
          &mdash; {evidence.sourceName}
        </span>
        <span className="flex items-center gap-1 text-muted-foreground">
          {sentiment.icon}
          {sentiment.label}
        </span>
      </div>

      {/* Insight + Relevance */}
      <div className="flex items-center justify-between gap-2 text-xs">
        <span className="text-muted-foreground line-clamp-1">
          Insight: {evidence.insightTitle}
        </span>
        <Badge
          variant="secondary"
          className={`shrink-0 text-xs ${relevanceBadgeClass(evidence.relevance)}`}
        >
          {evidence.relevance.toFixed(2)}
        </Badge>
      </div>
    </div>
  )
}
