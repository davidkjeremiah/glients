"use client"

import { AlertTriangle, ArrowDown, ArrowUp, Pause, Play, RefreshCw, Settings, Unplug } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card"
import { IntegrationLogo } from "@/components/integrations/integration-logo"
import {
  type ActiveConnection,
  connectionStatusDotClass,
  protocolBadgeClass,
  statusLabel,
} from "@/lib/integrations-schema"

function formatRelativeTime(dateStr: string | null): string {
  if (!dateStr) return "Never"
  const now = Date.now()
  const date = new Date(dateStr).getTime()
  const diff = now - date
  const minutes = Math.floor(diff / 60000)
  if (minutes < 1) return "Just now"
  if (minutes < 60) return `${minutes}m ago`
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `${hours}h ago`
  const days = Math.floor(hours / 24)
  return `${days}d ago`
}

export function ActiveConnectionCard({
  connection,
  onConfigure,
  onSync,
  onPause,
  onDisconnect,
}: {
  connection: ActiveConnection
  onConfigure: (connection: ActiveConnection) => void
  onSync: (connectionId: string) => void
  onPause: (connectionId: string) => void
  onDisconnect: (connectionId: string) => void
}) {
  const isInbound = connection.direction === "inbound"
  const isPaused = connection.status === "paused"
  const isError = connection.status === "error"
  const isSyncing = connection.status === "syncing"

  return (
    <Card className="gap-0 py-0">
      <CardHeader className="flex-row items-center gap-3 border-b px-4 py-3">
        <IntegrationLogo
          iconType={connection.iconType}
          iconName={connection.iconName}
          iconColor={connection.iconColor}
          size="sm"
        />
        <div className="flex min-w-0 flex-1 items-center gap-2">
          <p className="truncate text-sm font-medium">{connection.name}</p>
          <Badge
            variant="outline"
            className="shrink-0 gap-1 text-[10px]"
          >
            {isInbound ? (
              <ArrowDown className="size-2.5" />
            ) : (
              <ArrowUp className="size-2.5" />
            )}
            {isInbound ? "Inbound" : "Outbound"}
          </Badge>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <Badge
            variant="outline"
            className={`text-[10px] ${protocolBadgeClass(connection.protocol)}`}
          >
            {connection.protocol.toUpperCase()}
          </Badge>
          <div className="flex items-center gap-1.5">
            <span
              className={`size-2 rounded-full ${connectionStatusDotClass(connection.status)}`}
            />
            <span className="text-xs text-muted-foreground">
              {statusLabel(connection.status)}
            </span>
          </div>
        </div>
      </CardHeader>

      <CardContent className="flex flex-col gap-3 px-4 py-3">
        {/* Scope */}
        <div className="flex flex-wrap gap-1.5">
          {connection.scope.map((s) => (
            <Badge key={s} variant="secondary" className="text-[10px]">
              {s}
            </Badge>
          ))}
        </div>

        {/* Stats */}
        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <span>
            Last sync: {formatRelativeTime(connection.lastSyncAt)}
          </span>
          <span className="text-muted-foreground/40">|</span>
          <span>
            {connection.itemsSynced.toLocaleString()}{" "}
            {isInbound ? "messages ingested" : "specs pushed"}
          </span>
          {connection.syncFrequency && (
            <>
              <span className="text-muted-foreground/40">|</span>
              <span>{connection.syncFrequency}</span>
            </>
          )}
        </div>

        {/* Error state */}
        {isError && connection.errorMessage && (
          <div className="flex items-start gap-2 rounded-md border border-red-200 bg-red-50 p-2.5 dark:border-red-900 dark:bg-red-950/30">
            <AlertTriangle className="mt-0.5 size-3.5 shrink-0 text-red-500" />
            <p className="text-xs text-red-600 dark:text-red-400">
              {connection.errorMessage}
            </p>
          </div>
        )}
      </CardContent>

      <CardFooter className="flex flex-wrap gap-2 border-t px-4 py-3">
        <Button
          variant="outline"
          size="xs"
          onClick={() => onConfigure(connection)}
        >
          <Settings className="size-3" />
          Configure
        </Button>
        {isInbound && (
          <Button
            variant="outline"
            size="xs"
            onClick={() => onSync(connection.id)}
            disabled={isSyncing || isError}
          >
            <RefreshCw
              className={`size-3 ${isSyncing ? "animate-spin" : ""}`}
            />
            Sync now
          </Button>
        )}
        {isInbound && (
          <Button
            variant="outline"
            size="xs"
            onClick={() => onPause(connection.id)}
          >
            {isPaused ? (
              <Play className="size-3" />
            ) : (
              <Pause className="size-3" />
            )}
            {isPaused ? "Resume" : "Pause"}
          </Button>
        )}
        {isError && (
          <Button
            variant="outline"
            size="xs"
            onClick={() => onSync(connection.id)}
          >
            <RefreshCw className="size-3" />
            Reconnect
          </Button>
        )}
        <Button
          variant="outline"
          size="xs"
          className="text-red-600 hover:text-red-600 dark:text-red-400"
          onClick={() => onDisconnect(connection.id)}
        >
          <Unplug className="size-3" />
          Disconnect
        </Button>
      </CardFooter>
    </Card>
  )
}
