"use client"

import { PROTOCOLS } from "@/lib/integrations-schema"

export function IntegrationProtocolLegend() {
  return (
    <div className="hidden items-center gap-4 md:flex">
      {PROTOCOLS.map((p) => (
        <div key={p.value} className="flex items-center gap-1.5">
          <span className={`size-2 rounded-full ${p.dotColor}`} />
          <span className="text-xs text-muted-foreground">{p.label}</span>
        </div>
      ))}
    </div>
  )
}
