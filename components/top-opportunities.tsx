import Link from "next/link"
import { Inbox } from "lucide-react"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const opportunities = [
  {
    id: 1,
    title: "In-app feedback widget",
    sources: 8,
    confidence: 92,
  },
  {
    id: 2,
    title: "Bulk export to CSV",
    sources: 5,
    confidence: 74,
  },
  {
    id: 3,
    title: "Role-based access controls",
    sources: 3,
    confidence: 56,
  },
]

function confidenceVariant(confidence: number) {
  if (confidence >= 80) return "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
  if (confidence >= 60) return "bg-blue-500/15 text-blue-600 dark:text-blue-400"
  return "bg-purple-500/15 text-purple-600 dark:text-purple-400"
}

export function TopOpportunities() {
  if (opportunities.length === 0) {
    return (
      <Card className="@container/card">
        <CardHeader>
          <CardTitle>Top Opportunities</CardTitle>
          <CardDescription>Highest confidence opportunities</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center gap-2 py-8 text-center">
            <Inbox className="size-8 text-muted-foreground" />
            <p className="text-sm text-muted-foreground">
              Upload sources and run analysis to discover opportunities
            </p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="@container/card">
      <CardHeader>
        <CardTitle>Top Opportunities</CardTitle>
        <CardDescription>Highest confidence opportunities</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {opportunities.map((opp, i) => (
            <Link
              key={opp.id}
              href={`/opportunities`}
              className="group flex items-center gap-3 rounded-lg border p-3 transition-colors hover:bg-muted/50"
            >
              <span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-muted text-xs font-medium text-muted-foreground">
                {i + 1}
              </span>
              <div className="flex-1 space-y-0.5">
                <p className="text-sm font-medium leading-tight">
                  {opp.title}
                </p>
                <p className="text-xs text-muted-foreground">
                  From {opp.sources} sources
                </p>
              </div>
              <Badge
                variant="secondary"
                className={confidenceVariant(opp.confidence)}
              >
                {opp.confidence}%
              </Badge>
            </Link>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
