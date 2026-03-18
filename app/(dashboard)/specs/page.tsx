"use client"

import * as React from "react"
import { ArrowLeft } from "lucide-react"

import { useIsMobile } from "@/hooks/use-mobile"
import { Button } from "@/components/ui/button"
import { SpecList } from "@/components/specs/spec-list"
import { SpecDetail } from "@/components/specs/spec-detail"
import { mockSpecs, createBlankSpec, type Spec } from "@/lib/specs-schema"

export default function SpecsPage() {
  const isMobile = useIsMobile()
  const [specs, setSpecs] = React.useState<Spec[]>(() => [...mockSpecs])
  const [selectedId, setSelectedId] = React.useState<number | null>(
    mockSpecs[0]?.id ?? null
  )
  const [filter, setFilter] = React.useState("all")
  const [isNewSpec, setIsNewSpec] = React.useState(false)
  const [mobileView, setMobileView] = React.useState<"list" | "detail">(
    "list"
  )

  // Filter pipeline
  const filteredSpecs = React.useMemo(() => {
    let results = [...specs]

    switch (filter) {
      case "all":
        results = results.filter((s) => s.status !== "archived")
        break
      case "draft":
        results = results.filter((s) => s.status === "draft")
        break
      case "final":
        results = results.filter((s) => s.status === "final")
        break
      case "archived":
        results = results.filter((s) => s.status === "archived")
        break
    }

    // Sort by updatedAt descending
    results.sort(
      (a, b) =>
        new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    )

    return results
  }, [specs, filter])

  const selectedSpec = specs.find((s) => s.id === selectedId) ?? null

  const handleSelect = React.useCallback(
    (id: number) => {
      setSelectedId(id)
      setIsNewSpec(false)
      if (isMobile) {
        setMobileView("detail")
      }
    },
    [isMobile]
  )

  const handleNewSpec = React.useCallback(() => {
    const newId = Math.max(0, ...specs.map((s) => s.id)) + 1
    const blank = createBlankSpec(newId)
    setSpecs((prev) => [blank, ...prev])
    setSelectedId(newId)
    setIsNewSpec(true)
    if (isMobile) {
      setMobileView("detail")
    }
  }, [specs, isMobile])

  const handleUpdate = React.useCallback((updated: Spec) => {
    setSpecs((prev) =>
      prev.map((s) => (s.id === updated.id ? updated : s))
    )
    setIsNewSpec(false)
  }, [])

  // Mobile: show either list or detail
  if (isMobile) {
    return (
      <div className="flex flex-1 flex-col overflow-hidden">
        {mobileView === "list" ? (
          <SpecList
            specs={filteredSpecs}
            selectedId={selectedId}
            onSelect={handleSelect}
            filter={filter}
            onFilterChange={setFilter}
            onNewSpec={handleNewSpec}
          />
        ) : (
          <>
            <div className="border-b p-3">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setMobileView("list")}
              >
                <ArrowLeft className="size-4" />
                Back to list
              </Button>
            </div>
            <div className="flex-1 overflow-y-auto">
              <SpecDetail
                spec={selectedSpec}
                onUpdate={handleUpdate}
                isNew={isNewSpec}
              />
            </div>
          </>
        )}
      </div>
    )
  }

  // Desktop: split view
  return (
    <div className="flex flex-1 overflow-hidden">
      {/* Left panel */}
      <div className="h-full w-[260px] shrink-0 overflow-hidden border-r">
        <SpecList
          specs={filteredSpecs}
          selectedId={selectedId}
          onSelect={handleSelect}
          filter={filter}
          onFilterChange={setFilter}
          onNewSpec={handleNewSpec}
        />
      </div>

      {/* Right panel */}
      <div className="h-full flex-1 overflow-hidden">
        <SpecDetail
          spec={selectedSpec}
          onUpdate={handleUpdate}
          isNew={isNewSpec}
        />
      </div>
    </div>
  )
}
