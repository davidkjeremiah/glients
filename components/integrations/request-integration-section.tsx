"use client"

import { MessageSquarePlus } from "lucide-react"
import { toast } from "sonner"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { mostRequestedIntegrations } from "@/lib/integrations-schema"

export function RequestIntegrationSection() {
  return (
    <div className="flex flex-col gap-4 rounded-lg border p-6 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-col gap-2">
        <h3 className="text-sm font-semibold">
          Don&apos;t see your tool?
        </h3>
        <p className="text-sm text-muted-foreground">
          Request an integration and we&apos;ll prioritize it based on demand.
        </p>
        <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          <span>Most requested:</span>
          {mostRequestedIntegrations.map((item) => (
            <Badge key={item.name} variant="secondary" className="text-[10px]">
              {item.name} ({item.votes})
            </Badge>
          ))}
        </div>
      </div>
      <Button
        variant="outline"
        size="sm"
        className="w-fit shrink-0"
        onClick={() =>
          toast.success("Request submitted — we'll review your suggestion")
        }
      >
        <MessageSquarePlus className="size-4" />
        Request an Integration
      </Button>
    </div>
  )
}
