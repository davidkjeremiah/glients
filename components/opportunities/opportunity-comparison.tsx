"use client"

import { Check, X } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  type Opportunity,
  confidenceBadgeClass,
  impactBadgeClass,
  effortBadgeClass,
} from "@/lib/opportunities-schema"

const COMPARISON_ROWS: {
  label: string
  render: (opp: Opportunity) => React.ReactNode
}[] = [
  {
    label: "Confidence",
    render: (opp) => (
      <Badge
        variant="secondary"
        className={`text-xs ${confidenceBadgeClass(opp.confidence)}`}
      >
        {opp.confidence}%
      </Badge>
    ),
  },
  {
    label: "Impact",
    render: (opp) => (
      <Badge
        variant="secondary"
        className={`text-xs ${impactBadgeClass(opp.impact)}`}
      >
        {opp.impact}
      </Badge>
    ),
  },
  {
    label: "Effort",
    render: (opp) => (
      <Badge
        variant="secondary"
        className={`text-xs ${effortBadgeClass(opp.effort)}`}
      >
        {opp.effort}
      </Badge>
    ),
  },
  {
    label: "Sources",
    render: (opp) => (
      <span className="text-sm">{opp.sourceCount} sources</span>
    ),
  },
  {
    label: "Insights",
    render: (opp) => (
      <span className="text-sm">{opp.insightCount} insights</span>
    ),
  },
  {
    label: "Top segment",
    render: (opp) =>
      opp.segments[0] ? (
        <Badge variant="outline" className="text-xs">
          {opp.segments[0]}
        </Badge>
      ) : (
        <span className="text-muted-foreground text-xs">None</span>
      ),
  },
  {
    label: "Contradictions",
    render: (opp) => (
      <span className="text-sm">
        {opp.contradictions.length > 0 ? (
          <span className="text-amber-600 dark:text-amber-400">
            {opp.contradictions.length} found
          </span>
        ) : (
          <span className="text-muted-foreground">None</span>
        )}
      </span>
    ),
  },
  {
    label: "Has spec",
    render: (opp) =>
      opp.specId != null ? (
        <Check className="size-4 text-emerald-500" />
      ) : (
        <X className="size-4 text-muted-foreground" />
      ),
  },
]

export function OpportunityComparison({
  opportunities,
}: {
  opportunities: Opportunity[]
}) {
  if (opportunities.length === 0) {
    return (
      <div className="flex h-full items-center justify-center p-8">
        <p className="text-muted-foreground text-sm">
          Select 2-3 opportunities from the list to compare them side by side.
        </p>
      </div>
    )
  }

  if (opportunities.length === 1) {
    return (
      <div className="flex h-full items-center justify-center p-8">
        <p className="text-muted-foreground text-sm">
          Select at least one more opportunity to start comparing.
        </p>
      </div>
    )
  }

  return (
    <div className="flex h-full flex-col overflow-y-auto">
      <div className="p-6">
        <h2 className="mb-1 text-lg font-semibold">Compare Opportunities</h2>
        <p className="text-muted-foreground mb-4 text-xs">
          Side-by-side comparison of {opportunities.length} opportunities
        </p>

        <div className="overflow-x-auto rounded-lg border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[140px] text-xs">Attribute</TableHead>
                {opportunities.map((opp) => (
                  <TableHead key={opp.id} className="min-w-[180px] text-xs">
                    {opp.title}
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {COMPARISON_ROWS.map((row) => (
                <TableRow key={row.label}>
                  <TableCell className="text-muted-foreground text-xs font-medium">
                    {row.label}
                  </TableCell>
                  {opportunities.map((opp) => (
                    <TableCell key={opp.id}>{row.render(opp)}</TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  )
}
