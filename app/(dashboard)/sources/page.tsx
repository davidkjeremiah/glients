"use client"

import * as React from "react"
import { Plug } from "lucide-react"

import { Button } from "@/components/ui/button"
import { SourcesUploadZone } from "@/components/sources/sources-upload-zone"
import { SourcesDataTable } from "@/components/sources/sources-data-table"
import { SourcesDetailDrawer } from "@/components/sources/sources-detail-drawer"
import { type Source, type SourceType, mockSources } from "@/lib/sources-schema"

export default function SourcesPage() {
  const [sources, setSources] = React.useState<Source[]>(() => [...mockSources])
  const [selectedSource, setSelectedSource] = React.useState<Source | null>(
    null
  )
  const [drawerOpen, setDrawerOpen] = React.useState(false)

  const handleSourceClick = React.useCallback((source: Source) => {
    setSelectedSource(source)
    setDrawerOpen(true)
  }, [])

  const handleFilesAccepted = React.useCallback(
    (files: { name: string; type: SourceType }[]) => {
      const newSources: Source[] = files.map((f, i) => ({
        id: Date.now() + i,
        name: f.name,
        type: f.type,
        status: "processing" as const,
        uploadedAt: new Date().toISOString().split("T")[0],
        size: "—",
        insights: 0,
        sentiment: "neutral" as const,
        summary: "Processing — insights will be extracted shortly.",
        rawContent: "",
        format: `.${f.name.split(".").pop()?.toLowerCase() ?? "unknown"}`,
        processingTime: null,
      }))
      setSources((prev) => [...newSources, ...prev])
    },
    []
  )

  return (
    <div className="flex flex-1 flex-col gap-6 p-4 pt-0 lg:p-6 lg:pt-0">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Sources</h1>
          <p className="text-muted-foreground text-sm">
            Upload interviews, feedback, surveys, and docs
          </p>
        </div>
        <Button size="sm">
          <Plug className="size-4" />
          Sync
        </Button>
      </div>

      {/* Upload Zone */}
      <SourcesUploadZone onFilesAccepted={handleFilesAccepted} />

      {/* Data Table */}
      <SourcesDataTable data={sources} onSourceClick={handleSourceClick} />

      {/* Detail Drawer */}
      <SourcesDetailDrawer
        source={selectedSource}
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
      />
    </div>
  )
}
