"use client"

import {
  Archive,
  Calendar,
  CheckCircle,
  ExternalLink,
  FileText,
  Lightbulb,
  Percent,
  ThumbsDown,
  ThumbsUp,
  Minus,
  Trash2,
  TrendingUp,
} from "lucide-react"
import { toast } from "sonner"

import { useIsMobile } from "@/hooks/use-mobile"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  type Insight,
  categoryBadgeClass,
  categoryLabel,
  confidenceBadgeClass,
  sentimentBadgeClass,
  sentimentLabel,
  mockInsights,
} from "@/lib/insights-schema"

function sentimentIcon(sentiment: string) {
  switch (sentiment) {
    case "positive":
      return <ThumbsUp className="size-3.5" />
    case "negative":
      return <ThumbsDown className="size-3.5" />
    default:
      return <Minus className="size-3.5" />
  }
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  })
}

function OverviewTab({ insight }: { insight: Insight }) {
  return (
    <div className="flex flex-col gap-4 text-sm">
      {/* Quote */}
      <blockquote className="border-l-2 border-primary/30 pl-4 italic text-muted-foreground">
        &ldquo;{insight.quote}&rdquo;
      </blockquote>

      {/* Badges */}
      <div className="flex flex-wrap items-center gap-2">
        <Badge variant="secondary" className={categoryBadgeClass(insight.category)}>
          {categoryLabel(insight.category)}
        </Badge>
        <Badge variant="secondary" className={sentimentBadgeClass(insight.sentiment)}>
          {sentimentIcon(insight.sentiment)}
          {sentimentLabel(insight.sentiment)}
        </Badge>
        <Badge variant="secondary" className={confidenceBadgeClass(insight.confidence)}>
          <Percent className="size-3" />
          {insight.confidence}% confidence
        </Badge>
      </div>

      <Separator />

      {/* Metadata */}
      <div className="grid grid-cols-2 gap-3">
        <div className="flex items-center gap-2">
          <Calendar className="text-muted-foreground size-4" />
          <div>
            <p className="text-muted-foreground text-xs">Created</p>
            <p className="font-medium">{formatDate(insight.createdAt)}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <FileText className="text-muted-foreground size-4" />
          <div>
            <p className="text-muted-foreground text-xs">Source</p>
            <p className="font-medium">{insight.source.name}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Lightbulb className="text-muted-foreground size-4" />
          <div>
            <p className="text-muted-foreground text-xs">Status</p>
            <p className="font-medium capitalize">{insight.status}</p>
          </div>
        </div>
        {insight.opportunityId && (
          <div className="flex items-center gap-2">
            <TrendingUp className="text-muted-foreground size-4" />
            <div>
              <p className="text-muted-foreground text-xs">Opportunity</p>
              <p className="font-medium">#{insight.opportunityId}</p>
            </div>
          </div>
        )}
      </div>

      {/* Tags */}
      {insight.tags.length > 0 && (
        <>
          <Separator />
          <div>
            <p className="text-muted-foreground mb-2 text-xs font-medium uppercase tracking-wider">
              Tags
            </p>
            <div className="flex flex-wrap gap-1.5">
              {insight.tags.map((tag) => (
                <Badge key={tag} variant="outline" className="text-muted-foreground text-xs">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  )
}

function ContextTab({ insight }: { insight: Insight }) {
  const relatedInsights = mockInsights.filter(
    (i) => i.source.id === insight.source.id && i.id !== insight.id
  )

  return (
    <div className="flex flex-col gap-4 text-sm">
      {/* Source Info */}
      <div className="flex flex-col gap-2 rounded-lg border p-3">
        <div className="flex items-center gap-2">
          <FileText className="text-muted-foreground size-4" />
          <div>
            <p className="font-medium">{insight.source.name}</p>
            <p className="text-muted-foreground text-xs capitalize">
              {insight.source.type}
            </p>
          </div>
        </div>
      </div>

      {/* Opportunity Link */}
      {insight.opportunityId && (
        <div className="flex items-center gap-2 rounded-lg border border-blue-200 p-3 dark:border-blue-900/50">
          <TrendingUp className="size-4 text-blue-600 dark:text-blue-400" />
          <div className="flex-1">
            <p className="text-sm font-medium">Linked to Opportunity #{insight.opportunityId}</p>
            <p className="text-muted-foreground text-xs">
              This insight has been promoted to an opportunity.
            </p>
          </div>
          <ExternalLink className="text-muted-foreground size-4" />
        </div>
      )}

      {/* Related Insights */}
      <div>
        <p className="text-muted-foreground mb-2 text-xs font-medium uppercase tracking-wider">
          Related insights from same source ({relatedInsights.length})
        </p>
        {relatedInsights.length === 0 ? (
          <p className="text-muted-foreground text-sm">
            No other insights from this source.
          </p>
        ) : (
          <div className="flex flex-col gap-2">
            {relatedInsights.slice(0, 5).map((related) => (
              <div
                key={related.id}
                className="flex items-start gap-2 rounded-lg border p-2.5"
              >
                <Badge
                  variant="secondary"
                  className={`shrink-0 text-xs ${categoryBadgeClass(related.category)}`}
                >
                  {categoryLabel(related.category)}
                </Badge>
                <p className="text-muted-foreground text-xs line-clamp-2">
                  {related.title}
                </p>
              </div>
            ))}
            {relatedInsights.length > 5 && (
              <p className="text-muted-foreground text-xs">
                +{relatedInsights.length - 5} more
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

function ActionsTab({
  insight,
  onClose,
}: {
  insight: Insight
  onClose: () => void
}) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-2 rounded-lg border p-4">
        <div className="flex items-center gap-2">
          <CheckCircle className="text-muted-foreground size-4" />
          <div>
            <p className="text-sm font-medium">Mark as Reviewed</p>
            <p className="text-muted-foreground text-xs">
              Flag this insight as reviewed by your team.
            </p>
          </div>
        </div>
        <Button
          variant="outline"
          size="sm"
          className="w-fit"
          onClick={() => {
            toast.success(`"${insight.title}" marked as reviewed`)
            onClose()
          }}
        >
          Mark Reviewed
        </Button>
      </div>

      {!insight.opportunityId && (
        <div className="flex flex-col gap-2 rounded-lg border border-blue-200 p-4 dark:border-blue-900/50">
          <div className="flex items-center gap-2">
            <TrendingUp className="size-4 text-blue-600 dark:text-blue-400" />
            <div>
              <p className="text-sm font-medium">Promote to Opportunity</p>
              <p className="text-muted-foreground text-xs">
                Convert this insight into a trackable opportunity.
              </p>
            </div>
          </div>
          <Button
            variant="outline"
            size="sm"
            className="w-fit"
            onClick={() => {
              toast.success(`"${insight.title}" promoted to opportunity`)
              onClose()
            }}
          >
            Promote
          </Button>
        </div>
      )}

      <div className="flex flex-col gap-2 rounded-lg border p-4">
        <div className="flex items-center gap-2">
          <Archive className="text-muted-foreground size-4" />
          <div>
            <p className="text-sm font-medium">Archive Insight</p>
            <p className="text-muted-foreground text-xs">
              Remove from active list. You can restore it later.
            </p>
          </div>
        </div>
        <Button
          variant="outline"
          size="sm"
          className="w-fit"
          onClick={() => {
            toast.success(`"${insight.title}" archived`)
            onClose()
          }}
        >
          Archive
        </Button>
      </div>

      <div className="flex flex-col gap-2 rounded-lg border border-red-200 p-4 dark:border-red-900/50">
        <div className="flex items-center gap-2">
          <Trash2 className="size-4 text-red-600 dark:text-red-400" />
          <div>
            <p className="text-sm font-medium">Delete Insight</p>
            <p className="text-muted-foreground text-xs">
              Permanently delete this insight.
            </p>
          </div>
        </div>
        <Button
          variant="destructive"
          size="sm"
          className="w-fit"
          onClick={() => {
            toast.success(`"${insight.title}" deleted`)
            onClose()
          }}
        >
          Delete
        </Button>
      </div>
    </div>
  )
}

export function InsightsDetailDrawer({
  insight,
  open,
  onOpenChange,
}: {
  insight: Insight | null
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const isMobile = useIsMobile()

  if (!insight) return null

  return (
    <Drawer
      direction={isMobile ? "bottom" : "right"}
      open={open}
      onOpenChange={onOpenChange}
    >
      <DrawerContent>
        <DrawerHeader className="gap-1">
          <DrawerTitle>{insight.title}</DrawerTitle>
          <DrawerDescription>
            {categoryLabel(insight.category)}
          </DrawerDescription>
        </DrawerHeader>
        <div className="flex flex-1 flex-col overflow-y-auto px-4">
          <Tabs defaultValue="overview">
            <TabsList className="w-full">
              <TabsTrigger value="overview" className="flex-1">
                Overview
              </TabsTrigger>
              <TabsTrigger value="context" className="flex-1">
                Context
              </TabsTrigger>
              <TabsTrigger value="actions" className="flex-1">
                Actions
              </TabsTrigger>
            </TabsList>
            <TabsContent value="overview" className="pt-4">
              <OverviewTab insight={insight} />
            </TabsContent>
            <TabsContent value="context" className="pt-4">
              <ContextTab insight={insight} />
            </TabsContent>
            <TabsContent value="actions" className="pt-4">
              <ActionsTab
                insight={insight}
                onClose={() => onOpenChange(false)}
              />
            </TabsContent>
          </Tabs>
        </div>
        <DrawerFooter>
          <DrawerClose asChild>
            <Button variant="outline">Close</Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}
