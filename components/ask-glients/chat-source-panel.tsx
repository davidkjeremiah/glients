"use client"

import Link from "next/link"
import { ArrowRight, Calendar, FileText, HardDrive, Quote } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet"
import { type Citation } from "@/lib/chat-schema"
import { mockSources, SOURCE_TYPES } from "@/lib/sources-schema"
import { mockInsights } from "@/lib/insights-schema"

function typeLabel(typeValue: string) {
  return SOURCE_TYPES.find((t) => t.value === typeValue)?.label ?? typeValue
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  })
}

function QuoteInContext({
  quote,
  rawContent,
}: {
  quote: string
  rawContent: string | undefined
}) {
  if (!rawContent) {
    return (
      <blockquote className="border-l-2 border-l-primary/30 pl-3 text-sm italic text-muted-foreground">
        &ldquo;{quote}&rdquo;
      </blockquote>
    )
  }

  const idx = rawContent.indexOf(quote)
  if (idx === -1) {
    return (
      <blockquote className="border-l-2 border-l-primary/30 pl-3 text-sm italic text-muted-foreground">
        &ldquo;{quote}&rdquo;
      </blockquote>
    )
  }

  const contextBefore = rawContent.slice(Math.max(0, idx - 200), idx)
  const contextAfter = rawContent.slice(
    idx + quote.length,
    Math.min(rawContent.length, idx + quote.length + 200)
  )

  const prefixEllipsis = idx > 200 ? "..." : ""
  const suffixEllipsis =
    idx + quote.length + 200 < rawContent.length ? "..." : ""

  return (
    <div className="rounded-md border bg-muted/30 p-3 text-sm leading-relaxed text-muted-foreground">
      {prefixEllipsis}
      {contextBefore}
      <mark className="bg-yellow-200/30 text-foreground dark:bg-yellow-500/20">
        {quote}
      </mark>
      {contextAfter}
      {suffixEllipsis}
    </div>
  )
}

export function ChatSourcePanel({
  open,
  onOpenChange,
  citation,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  citation: Citation | null
}) {
  if (!citation) return null

  const source = mockSources.find((s) => s.id === citation.sourceId)
  const relatedInsights = mockInsights.filter(
    (i) => i.source.id === citation.sourceId
  )

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-full overflow-y-auto sm:w-[400px] sm:max-w-[400px]">
        <SheetHeader>
          <SheetTitle>{citation.sourceName}</SheetTitle>
          <SheetDescription>
            <Badge variant="outline" className="text-muted-foreground">
              {typeLabel(citation.sourceType)}
            </Badge>
          </SheetDescription>
        </SheetHeader>

        <div className="flex flex-col gap-4 px-4 pb-4">
          {/* Source metadata */}
          {source && (
            <div className="grid grid-cols-2 gap-3">
              <div className="flex items-center gap-2">
                <FileText className="size-4 text-muted-foreground" />
                <div>
                  <p className="text-xs text-muted-foreground">Format</p>
                  <p className="text-sm font-medium">{source.format}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <HardDrive className="size-4 text-muted-foreground" />
                <div>
                  <p className="text-xs text-muted-foreground">Size</p>
                  <p className="text-sm font-medium">{source.size}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="size-4 text-muted-foreground" />
                <div>
                  <p className="text-xs text-muted-foreground">Uploaded</p>
                  <p className="text-sm font-medium">
                    {formatDate(source.uploadedAt)}
                  </p>
                </div>
              </div>
            </div>
          )}

          <Separator />

          {/* Quote in Context */}
          <div>
            <div className="mb-2 flex items-center gap-1.5">
              <Quote className="size-3.5 text-muted-foreground" />
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Quote in Context
              </p>
            </div>
            <QuoteInContext
              quote={citation.quote}
              rawContent={source?.rawContent}
            />
          </div>

          <Separator />

          {/* Related insights from this source */}
          <div>
            <p className="mb-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Related Insights ({relatedInsights.length})
            </p>
            {relatedInsights.length > 0 ? (
              <div className="flex flex-col gap-2">
                {relatedInsights.slice(0, 5).map((insight) => (
                  <div
                    key={insight.id}
                    className="rounded-lg border p-2.5 text-sm"
                  >
                    <p className="font-medium">{insight.title}</p>
                    <div className="mt-1 flex items-center gap-1.5">
                      <Badge
                        variant="secondary"
                        className="text-[10px]"
                      >
                        {insight.confidence}%
                      </Badge>
                      <Badge variant="outline" className="text-[10px]">
                        {insight.sentiment}
                      </Badge>
                    </div>
                  </div>
                ))}
                {relatedInsights.length > 5 && (
                  <p className="text-xs text-muted-foreground">
                    +{relatedInsights.length - 5} more insights
                  </p>
                )}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">
                No insights from this source.
              </p>
            )}
          </div>

          <Separator />

          {/* Link to Sources page */}
          <Button variant="outline" size="sm" className="w-fit" asChild>
            <Link href="/sources">
              Open full source
              <ArrowRight className="size-3.5" />
            </Link>
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  )
}
