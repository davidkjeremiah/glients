"use client"

import * as React from "react"
import Link from "next/link"
import {
  AlertTriangle,
  ArrowRight,
  Check,
  ChevronDown,
  FileText,
  MessageCircle,
  Sparkles,
  Users,
  X,
} from "lucide-react"
import { toast } from "sonner"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Separator } from "@/components/ui/separator"
import { EvidenceCard } from "@/components/opportunities/evidence-card"
import {
  type Opportunity,
  confidenceBadgeClass,
  impactBadgeClass,
  effortBadgeClass,
} from "@/lib/opportunities-schema"

export function OpportunityDetail({
  opportunity,
  onSelectRelated,
}: {
  opportunity: Opportunity | null
  onSelectRelated: (id: number) => void
}) {
  const [showAllEvidence, setShowAllEvidence] = React.useState(false)

  // Reset evidence expansion when opportunity changes
  React.useEffect(() => {
    setShowAllEvidence(false)
  }, [opportunity?.id])

  if (!opportunity) {
    return (
      <div className="flex h-full items-center justify-center p-8">
        <p className="text-muted-foreground text-sm">
          Select an opportunity to view details.
        </p>
      </div>
    )
  }

  const visibleEvidence = showAllEvidence
    ? opportunity.evidence
    : opportunity.evidence.slice(0, 5)
  const hasMoreEvidence = opportunity.evidence.length > 5

  return (
    <div className="flex h-full flex-col overflow-y-auto">
      <div className="flex flex-col gap-6 p-6">
        {/* Section 1: Header */}
        <div className="flex flex-col gap-3">
          <h1 className="text-2xl font-semibold tracking-tight">
            {opportunity.title}
          </h1>
          <div className="flex flex-wrap items-center gap-2">
            <Badge
              variant="secondary"
              className={confidenceBadgeClass(opportunity.confidence)}
            >
              Confidence: {opportunity.confidence}%
            </Badge>
            <Badge
              variant="secondary"
              className={impactBadgeClass(opportunity.impact)}
            >
              Impact: {opportunity.impact}
            </Badge>
            <Badge
              variant="secondary"
              className={effortBadgeClass(opportunity.effort)}
            >
              Effort: {opportunity.effort}
            </Badge>
            <Badge variant="outline" className="text-muted-foreground">
              <FileText className="size-3" />
              {opportunity.sourceCount} sources
            </Badge>
          </div>
        </div>

        {/* Section 2: Summary */}
        <div className="flex flex-col gap-2">
          {opportunity.summary.split("\n\n").map((paragraph, i) => (
            <p
              key={i}
              className="text-muted-foreground text-sm leading-relaxed"
            >
              {paragraph}
            </p>
          ))}
        </div>

        {/* Section 3: Action Buttons */}
        <div className="flex flex-wrap gap-2">
          {opportunity.specId ? (
            <Button size="sm" asChild>
              <Link href="/specs">
                View Spec
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          ) : (
            <Button
              size="sm"
              onClick={() =>
                toast.success(
                  `Generating spec for "${opportunity.title}"...`
                )
              }
            >
              <Sparkles className="size-4" />
              Generate Spec
            </Button>
          )}
          <Button variant="outline" size="sm" asChild>
            <Link href="/ask-glients">
              <MessageCircle className="size-4" />
              Ask About This
            </Link>
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() =>
              toast.success(`"${opportunity.title}" marked as reviewed`)
            }
          >
            <Check className="size-4" />
            Mark Reviewed
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                size="sm"
                className="text-red-600 hover:text-red-600 dark:text-red-400"
              >
                <X className="size-4" />
                Dismiss
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuItem
                onClick={() =>
                  toast.success("Dismissed: Already building this")
                }
              >
                Already building this
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => toast.success("Dismissed: Not relevant")}
              >
                Not relevant
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() =>
                  toast.success("Dismissed: Evidence too weak")
                }
              >
                Evidence too weak
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => toast.success("Dismissed: Other")}
              >
                Other
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <Separator />

        {/* Section 4: Evidence */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-semibold">Evidence</h3>
            <Badge variant="outline" className="text-muted-foreground text-xs">
              {opportunity.evidence.length}
            </Badge>
          </div>

          {/* Evidence gap warning */}
          {opportunity.sourceCount < 3 && (
            <div className="flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-500/5 p-3 dark:border-amber-900/50">
              <AlertTriangle className="mt-0.5 size-4 shrink-0 text-amber-600 dark:text-amber-400" />
              <div className="text-xs">
                <p className="font-medium text-amber-600 dark:text-amber-400">
                  Limited evidence
                </p>
                <p className="text-muted-foreground">
                  This opportunity is based on only {opportunity.sourceCount}{" "}
                  source(s). Consider uploading more interviews or feedback to
                  strengthen confidence.
                </p>
              </div>
            </div>
          )}

          <div className="flex flex-col gap-2">
            {visibleEvidence.map((ev) => (
              <EvidenceCard key={ev.id} evidence={ev} />
            ))}
          </div>

          {hasMoreEvidence && (
            <Button
              variant="ghost"
              size="sm"
              className="w-fit"
              onClick={() => setShowAllEvidence(!showAllEvidence)}
            >
              {showAllEvidence
                ? "Show less"
                : `Show all evidence (${opportunity.evidence.length})`}
            </Button>
          )}
        </div>

        {/* Section 5: Contradictions */}
        {opportunity.contradictions.length > 0 && (
          <>
            <Separator />
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <AlertTriangle className="size-4 text-amber-600 dark:text-amber-400" />
                <h3 className="text-sm font-semibold">Contradictions</h3>
                <Badge
                  variant="outline"
                  className="text-muted-foreground text-xs"
                >
                  {opportunity.contradictions.length}
                </Badge>
              </div>
              {opportunity.contradictions.map((c) => (
                <div
                  key={c.id}
                  className="flex flex-col gap-2 rounded-lg border border-amber-200 p-4 dark:border-amber-900/50"
                >
                  <p className="text-sm font-medium">{c.statement}</p>
                  <p className="text-muted-foreground text-xs">
                    Source: {c.sources.join(", ")}
                  </p>
                  <p className="text-muted-foreground text-xs italic">
                    Implication: {c.implication}
                  </p>
                </div>
              ))}
            </div>
          </>
        )}

        {/* Section 6: Target Segments */}
        {opportunity.segments.length > 0 && (
          <>
            <Separator />
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <Users className="text-muted-foreground size-4" />
                <h3 className="text-sm font-semibold">Target Segments</h3>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {opportunity.segments.map((segment) => (
                  <Badge
                    key={segment}
                    variant="outline"
                    className="text-muted-foreground cursor-pointer text-xs hover:bg-accent"
                    onClick={() =>
                      toast.info(`Filter insights by: ${segment}`)
                    }
                  >
                    {segment}
                  </Badge>
                ))}
              </div>
            </div>
          </>
        )}

        {/* Section 7: Related Opportunities */}
        {opportunity.relatedOpportunities.length > 0 && (
          <>
            <Separator />
            <div className="flex flex-col gap-2">
              <h3 className="text-sm font-semibold">Related Opportunities</h3>
              {opportunity.relatedOpportunities.map((rel) => (
                <button
                  key={rel.id}
                  type="button"
                  className="flex flex-col gap-1 rounded-lg border p-3 text-left transition-colors hover:bg-accent/50"
                  onClick={() => onSelectRelated(rel.id)}
                >
                  <div className="flex items-center gap-2">
                    <ArrowRight className="text-muted-foreground size-3.5" />
                    <span className="text-sm font-medium">{rel.title}</span>
                    <Badge
                      variant="secondary"
                      className={`text-xs ${confidenceBadgeClass(rel.confidence)}`}
                    >
                      {rel.confidence}%
                    </Badge>
                  </div>
                  <p className="text-muted-foreground pl-5.5 text-xs">
                    {rel.reason}
                  </p>
                </button>
              ))}
            </div>
          </>
        )}

        {/* Section 8: AI Reasoning (collapsible) */}
        <Separator />
        <Collapsible>
          <CollapsibleTrigger asChild>
            <Button
              variant="ghost"
              size="sm"
              className="text-muted-foreground w-full justify-between"
            >
              How Glients synthesized this opportunity
              <ChevronDown className="size-4 transition-transform [[data-state=open]>&]:rotate-180" />
            </Button>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <div className="rounded-lg bg-muted/50 p-4">
              <pre className="text-muted-foreground whitespace-pre-wrap font-sans text-xs leading-relaxed">
                {opportunity.reasoning}
              </pre>
            </div>
          </CollapsibleContent>
        </Collapsible>
      </div>
    </div>
  )
}
