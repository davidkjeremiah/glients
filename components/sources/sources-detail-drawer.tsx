"use client"

import {
  Archive,
  Calendar,
  Clock,
  Download,
  FileText,
  HardDrive,
  Info,
  Lightbulb,
  RefreshCw,
  Trash2,
  Users,
} from "lucide-react"
import {
  IconCircleCheckFilled,
  IconCloudUpload,
  IconExclamationCircle,
  IconLoader,
  IconMicrophone,
  IconTopologyStar3,
} from "@tabler/icons-react"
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
  type Source,
  type SourceInsight,
  SOURCE_TYPES,
  mockInsights,
} from "@/lib/sources-schema"

function statusIcon(status: string) {
  switch (status) {
    case "processed":
      return (
        <IconCircleCheckFilled className="fill-emerald-500 dark:fill-emerald-400" />
      )
    case "processing":
      return <IconLoader />
    case "failed":
      return (
        <IconExclamationCircle className="text-red-500 dark:text-red-400" />
      )
    case "context":
      return <IconTopologyStar3 />
    case "transcribing":
      return <IconMicrophone />
    case "uploading":
      return <IconCloudUpload />
    default:
      return null
  }
}

function categoryBadgeClass(category: string) {
  switch (category) {
    case "Pain Point":
      return "bg-red-500/15 text-red-600 dark:text-red-400"
    case "Feature Request":
      return "bg-blue-500/15 text-blue-600 dark:text-blue-400"
    case "Praise":
      return "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
    default:
      return "bg-muted text-muted-foreground"
  }
}

function confidenceBadgeClass(confidence: number) {
  if (confidence >= 80)
    return "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
  if (confidence >= 60)
    return "bg-blue-500/15 text-blue-600 dark:text-blue-400"
  return "bg-purple-500/15 text-purple-600 dark:text-purple-400"
}

function sentimentBadgeClass(sentiment: string) {
  switch (sentiment) {
    case "positive":
      return "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
    case "negative":
      return "bg-red-500/15 text-red-600 dark:text-red-400"
    default:
      return "bg-muted text-muted-foreground"
  }
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  })
}

function typeLabel(typeValue: string) {
  return SOURCE_TYPES.find((t) => t.value === typeValue)?.label ?? typeValue
}

function isProcessingStatus(status: string) {
  return (
    status === "processing" ||
    status === "uploading" ||
    status === "transcribing"
  )
}

/* ── Tab 1: Insights ── */
function InsightsTab({ source }: { source: Source }) {
  const insights: SourceInsight[] = mockInsights[source.id] ?? []

  return (
    <div className="flex flex-col gap-4 text-sm">
      {/* Summary */}
      <div>
        <p className="text-muted-foreground mb-1 text-xs font-medium uppercase tracking-wider">
          Summary
        </p>
        <p className="text-muted-foreground leading-relaxed">
          {source.summary}
        </p>
      </div>

      <Separator />

      {/* Product doc message */}
      {source.type === "product_docs" && (
        <div className="flex items-start gap-2 rounded-lg border border-blue-200 bg-blue-50/50 p-3 dark:border-blue-900/50 dark:bg-blue-950/20">
          <Info className="mt-0.5 size-4 shrink-0 text-blue-500" />
          <p className="text-muted-foreground text-sm">
            This source is used as context and does not generate insights.
          </p>
        </div>
      )}

      {/* Processing message */}
      {isProcessingStatus(source.status) && (
        <div className="flex items-start gap-2 rounded-lg border p-3">
          <IconLoader className="mt-0.5 size-4 shrink-0 animate-spin" />
          <p className="text-muted-foreground text-sm">
            Insights will appear once processing completes.
          </p>
        </div>
      )}

      {/* Insight cards */}
      {source.type !== "product_docs" &&
        !isProcessingStatus(source.status) &&
        (insights.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-2 py-8">
            <Lightbulb className="text-muted-foreground size-8" />
            <p className="text-muted-foreground text-sm">
              No insights extracted yet.
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {insights.map((insight) => (
              <div
                key={insight.id}
                className="flex flex-col gap-2 rounded-lg border p-3"
              >
                <div className="flex items-center justify-between">
                  <Badge
                    variant="secondary"
                    className={categoryBadgeClass(insight.category)}
                  >
                    {insight.category}
                  </Badge>
                  <Badge
                    variant="secondary"
                    className={confidenceBadgeClass(insight.confidence)}
                  >
                    {insight.confidence}%
                  </Badge>
                </div>
                <p className="text-muted-foreground text-sm">{insight.text}</p>

                {/* Quote */}
                {insight.quote && (
                  <blockquote className="text-muted-foreground border-l-2 border-l-primary/30 pl-3 text-xs italic">
                    &ldquo;{insight.quote}&rdquo;
                  </blockquote>
                )}

                {/* Tags + Sentiment row */}
                <div className="flex flex-wrap items-center gap-1.5">
                  {insight.tags.map((tag) => (
                    <Badge
                      key={tag}
                      variant="outline"
                      className="text-muted-foreground px-1.5 text-[10px]"
                    >
                      {tag}
                    </Badge>
                  ))}
                  <Badge
                    variant="secondary"
                    className={`ml-auto text-[10px] ${sentimentBadgeClass(insight.sentiment)}`}
                  >
                    {insight.sentiment}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        ))}
    </div>
  )
}

/* ── Tab 2: Raw Content ── */
function RawContentTab({ source }: { source: Source }) {
  if (!source.rawContent) {
    return (
      <div className="flex flex-col items-center justify-center gap-2 py-8">
        <FileText className="text-muted-foreground size-8" />
        <p className="text-muted-foreground text-sm">
          Raw content is not available for this source.
        </p>
      </div>
    )
  }

  return (
    <div className="max-h-[400px] overflow-y-auto rounded-lg border bg-muted/30 p-4">
      <pre className="whitespace-pre-wrap font-mono text-xs leading-relaxed">
        {source.rawContent}
      </pre>
    </div>
  )
}

/* ── Tab 3: Metadata ── */
function MetadataTab({
  source,
  onClose,
}: {
  source: Source
  onClose: () => void
}) {
  return (
    <div className="flex flex-col gap-4 text-sm">
      {/* File info */}
      <div className="grid grid-cols-2 gap-3">
        <div className="flex items-center gap-2">
          <FileText className="text-muted-foreground size-4" />
          <div>
            <p className="text-muted-foreground text-xs">Format</p>
            <p className="font-medium">{source.format}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <HardDrive className="text-muted-foreground size-4" />
          <div>
            <p className="text-muted-foreground text-xs">Size</p>
            <p className="font-medium">{source.size}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Calendar className="text-muted-foreground size-4" />
          <div>
            <p className="text-muted-foreground text-xs">Uploaded</p>
            <p className="font-medium">{formatDate(source.uploadedAt)}</p>
          </div>
        </div>
        {source.processingTime && (
          <div className="flex items-center gap-2">
            <Clock className="text-muted-foreground size-4" />
            <div>
              <p className="text-muted-foreground text-xs">Processing Time</p>
              <p className="font-medium">{source.processingTime}</p>
            </div>
          </div>
        )}
      </div>

      {/* Status + Sentiment */}
      <div className="flex flex-wrap items-center gap-2">
        <Badge variant="outline" className="text-muted-foreground">
          {typeLabel(source.type)}
        </Badge>
        <Badge variant="outline" className="text-muted-foreground px-1.5">
          {statusIcon(source.status)}
          {source.status.charAt(0).toUpperCase() + source.status.slice(1)}
        </Badge>
        <Badge
          variant="secondary"
          className={sentimentBadgeClass(source.sentiment)}
        >
          {source.sentiment}
        </Badge>
      </div>

      {/* Conditional: Participant info for interviews */}
      {source.type === "interviews" && source.participantInfo && (
        <>
          <Separator />
          <div>
            <div className="mb-1 flex items-center gap-1.5">
              <Users className="text-muted-foreground size-3.5" />
              <p className="text-muted-foreground text-xs font-medium uppercase tracking-wider">
                Participant Info
              </p>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              {source.participantInfo}
            </p>
          </div>
        </>
      )}

      {/* Conditional: Survey/CSV metadata */}
      {source.type === "surveys" && source.rowCount != null && (
        <>
          <Separator />
          <div>
            <p className="text-muted-foreground mb-1 text-xs font-medium uppercase tracking-wider">
              Survey Data
            </p>
            <p className="text-muted-foreground">
              <span className="font-medium">
                {source.rowCount.toLocaleString()}
              </span>{" "}
              rows
            </p>
            {source.columnHeaders && source.columnHeaders.length > 0 && (
              <div className="mt-1.5 flex flex-wrap gap-1">
                {source.columnHeaders.map((col) => (
                  <Badge
                    key={col}
                    variant="outline"
                    className="text-muted-foreground px-1.5 text-[10px]"
                  >
                    {col}
                  </Badge>
                ))}
              </div>
            )}
          </div>
        </>
      )}

      {/* Actions */}
      <Separator />
      <div className="flex flex-col gap-3">
        <div className="flex flex-col gap-2 rounded-lg border p-4">
          <div className="flex items-center gap-2">
            <Archive className="text-muted-foreground size-4" />
            <div>
              <p className="text-sm font-medium">Archive Source</p>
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
              toast.success(`"${source.name}" archived`)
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
              <p className="text-sm font-medium">Delete Source</p>
              <p className="text-muted-foreground text-xs">
                Permanently delete this source and all its insights.
              </p>
            </div>
          </div>
          <Button
            variant="destructive"
            size="sm"
            className="w-fit"
            onClick={() => {
              toast.success(`"${source.name}" deleted`)
              onClose()
            }}
          >
            Delete
          </Button>
        </div>
      </div>
    </div>
  )
}

export function SourcesDetailDrawer({
  source,
  open,
  onOpenChange,
}: {
  source: Source | null
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const isMobile = useIsMobile()

  if (!source) return null

  return (
    <Drawer
      direction={isMobile ? "bottom" : "right"}
      open={open}
      onOpenChange={onOpenChange}
    >
      <DrawerContent>
        <DrawerHeader className="gap-1">
          <DrawerTitle>{source.name}</DrawerTitle>
          <DrawerDescription>{typeLabel(source.type)}</DrawerDescription>
          {/* Header action buttons */}
          <div className="flex items-center gap-2 pt-1">
            <Button
              variant="outline"
              size="sm"
              onClick={() =>
                toast.success(
                  `"${source.name}" queued for re-processing`
                )
              }
            >
              <RefreshCw className="size-3.5" />
              Re-process
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() =>
                toast.success(`Download started for "${source.name}"`)
              }
            >
              <Download className="size-3.5" />
              Download
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="text-red-600 hover:text-red-600 dark:text-red-400"
              onClick={() => {
                toast.success(`"${source.name}" deleted`)
                onOpenChange(false)
              }}
            >
              <Trash2 className="size-3.5" />
              Delete
            </Button>
          </div>
        </DrawerHeader>
        <div className="flex flex-1 flex-col overflow-y-auto px-4">
          <Tabs defaultValue="insights">
            <TabsList className="w-full">
              <TabsTrigger value="insights" className="flex-1">
                Insights
              </TabsTrigger>
              <TabsTrigger value="raw-content" className="flex-1">
                Raw Content
              </TabsTrigger>
              <TabsTrigger value="metadata" className="flex-1">
                Metadata
              </TabsTrigger>
            </TabsList>
            <TabsContent value="insights" className="pt-4">
              <InsightsTab source={source} />
            </TabsContent>
            <TabsContent value="raw-content" className="pt-4">
              <RawContentTab source={source} />
            </TabsContent>
            <TabsContent value="metadata" className="pt-4">
              <MetadataTab
                source={source}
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
