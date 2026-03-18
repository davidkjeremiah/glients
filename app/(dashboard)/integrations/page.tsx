"use client"

import * as React from "react"
import { toast } from "sonner"

import { Separator } from "@/components/ui/separator"
import { ActiveConnectionsSection } from "@/components/integrations/active-connections-section"
import { IntegrationCatalogSection } from "@/components/integrations/integration-catalog-section"
import { IntegrationConfigureSheet } from "@/components/integrations/integration-configure-sheet"
import { IntegrationProtocolLegend } from "@/components/integrations/integration-protocol-legend"
import { RequestIntegrationSection } from "@/components/integrations/request-integration-section"
import {
  type ActiveConnection,
  INBOUND_CATEGORIES,
  OUTBOUND_CATEGORIES,
  mockActiveConnections,
  mockInboundIntegrations,
  mockOutboundIntegrations,
} from "@/lib/integrations-schema"

export default function IntegrationsPage() {
  const [connections, setConnections] = React.useState<ActiveConnection[]>(
    () => [...mockActiveConnections]
  )
  const [configureConnection, setConfigureConnection] =
    React.useState<ActiveConnection | null>(null)
  const [sheetOpen, setSheetOpen] = React.useState(false)

  const connectedIds = React.useMemo(
    () => new Set(connections.map((c) => c.integrationId)),
    [connections]
  )

  const handleConfigure = React.useCallback((connection: ActiveConnection) => {
    setConfigureConnection(connection)
    setSheetOpen(true)
  }, [])

  const handleSync = React.useCallback(
    (connectionId: string) => {
      setConnections((prev) =>
        prev.map((c) =>
          c.id === connectionId ? { ...c, status: "syncing" as const } : c
        )
      )
      toast.success("Sync started")

      // Simulate sync completing
      setTimeout(() => {
        setConnections((prev) =>
          prev.map((c) =>
            c.id === connectionId
              ? {
                  ...c,
                  status: "connected" as const,
                  lastSyncAt: new Date().toISOString(),
                  errorMessage: undefined,
                }
              : c
          )
        )
        toast.success("Sync completed")
      }, 2000)
    },
    []
  )

  const handlePause = React.useCallback((connectionId: string) => {
    setConnections((prev) =>
      prev.map((c) => {
        if (c.id !== connectionId) return c
        const newStatus =
          c.status === "paused"
            ? ("connected" as const)
            : ("paused" as const)
        toast.success(
          newStatus === "paused" ? "Integration paused" : "Integration resumed"
        )
        return { ...c, status: newStatus }
      })
    )
  }, [])

  const handleDisconnect = React.useCallback((connectionId: string) => {
    setConnections((prev) => prev.filter((c) => c.id !== connectionId))
    toast.success("Integration disconnected")
  }, [])

  const handleConnect = React.useCallback(
    (integrationId: string) => {
      const catalog = [...mockInboundIntegrations, ...mockOutboundIntegrations]
      const integration = catalog.find((i) => i.id === integrationId)
      if (!integration) return

      const newConnection: ActiveConnection = {
        id: `conn-${Date.now()}`,
        integrationId: integration.id,
        name: integration.name,
        direction: integration.direction,
        protocol: integration.protocol,
        status: "connected",
        connectedAt: new Date().toISOString(),
        lastSyncAt: null,
        nextSyncAt: null,
        syncFrequency:
          integration.direction === "inbound" ? "Every 15 min" : "On push",
        itemsSynced: 0,
        scope: [],
        iconType: integration.iconType,
        iconName: integration.iconName,
        iconColor: integration.iconColor,
      }

      setConnections((prev) => [newConnection, ...prev])
      setConfigureConnection(newConnection)
      setSheetOpen(true)
      toast.success(`${integration.name} connected`)
    },
    []
  )

  return (
    <div className="flex flex-1 flex-col gap-6 p-4 pt-0 lg:p-6 lg:pt-0">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Integrations
          </h1>
          <p className="text-sm text-muted-foreground">
            Pull feedback in. Push specs out. Close the loop between users and
            engineering.
          </p>
        </div>
        <IntegrationProtocolLegend />
      </div>

      {/* Active Connections */}
      <ActiveConnectionsSection
        connections={connections}
        onConfigure={handleConfigure}
        onSync={handleSync}
        onPause={handlePause}
        onDisconnect={handleDisconnect}
      />

      <Separator />

      {/* Inbound Integrations */}
      <IntegrationCatalogSection
        title="Inbound — Pull feedback into Glients"
        subtitle="Connect your customer-facing tools. Glients automatically ingests conversations, surveys, tickets, and docs as sources."
        integrations={mockInboundIntegrations}
        categories={INBOUND_CATEGORIES}
        connectedIds={connectedIds}
        onConnect={handleConnect}
      />

      <Separator />

      {/* Outbound Integrations */}
      <IntegrationCatalogSection
        title="Outbound — Push work out of Glients"
        subtitle="Send specs and decisions directly to your engineering and project management tools. No copy-pasting."
        integrations={mockOutboundIntegrations}
        categories={OUTBOUND_CATEGORIES}
        connectedIds={connectedIds}
        onConnect={handleConnect}
      />

      <Separator />

      {/* Request Integration */}
      <RequestIntegrationSection />

      {/* Configure Sheet */}
      <IntegrationConfigureSheet
        connection={configureConnection}
        open={sheetOpen}
        onOpenChange={setSheetOpen}
        onDisconnect={handleDisconnect}
        onPause={handlePause}
      />
    </div>
  )
}
