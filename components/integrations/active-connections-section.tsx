"use client"

import { Badge } from "@/components/ui/badge"
import { ActiveConnectionCard } from "@/components/integrations/active-connection-card"
import { type ActiveConnection } from "@/lib/integrations-schema"

export function ActiveConnectionsSection({
  connections,
  onConfigure,
  onSync,
  onPause,
  onDisconnect,
}: {
  connections: ActiveConnection[]
  onConfigure: (connection: ActiveConnection) => void
  onSync: (connectionId: string) => void
  onPause: (connectionId: string) => void
  onDisconnect: (connectionId: string) => void
}) {
  if (connections.length === 0) return null

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-2">
        <h2 className="text-lg font-semibold">Active Connections</h2>
        <Badge variant="secondary" className="text-xs">
          {connections.length}
        </Badge>
      </div>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {connections.map((connection) => (
          <ActiveConnectionCard
            key={connection.id}
            connection={connection}
            onConfigure={onConfigure}
            onSync={onSync}
            onPause={onPause}
            onDisconnect={onDisconnect}
          />
        ))}
      </div>
    </div>
  )
}
