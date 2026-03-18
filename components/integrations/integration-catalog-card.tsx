"use client"

import { Check, Sparkles } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { IntegrationLogo } from "@/components/integrations/integration-logo"
import {
  type CatalogIntegration,
  protocolBadgeClass,
} from "@/lib/integrations-schema"

export function IntegrationCatalogCard({
  integration,
  isConnected,
  onConnect,
}: {
  integration: CatalogIntegration
  isConnected: boolean
  onConnect: (integrationId: string) => void
}) {
  return (
    <div className="flex flex-col gap-3 rounded-lg border p-4 transition-colors hover:bg-muted/50">
      {/* Top row: logo + name + protocol badge */}
      <div className="flex items-center gap-3">
        <IntegrationLogo
          iconType={integration.iconType}
          iconName={integration.iconName}
          iconColor={integration.iconColor}
          size="md"
        />
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex items-center gap-2">
            <p className="truncate text-sm font-medium">{integration.name}</p>
            <Badge
              variant="outline"
              className={`shrink-0 text-[10px] ${protocolBadgeClass(integration.protocol)}`}
            >
              {integration.protocol.toUpperCase()}
            </Badge>
          </div>
        </div>
      </div>

      {/* Description */}
      <p className="line-clamp-2 text-sm text-muted-foreground">
        {integration.description}
      </p>

      {/* MCP note */}
      {integration.mcpNote && (
        <div className="flex items-center gap-1.5 text-xs text-emerald-600 dark:text-emerald-400">
          <Sparkles className="size-3" />
          <span>{integration.mcpNote}</span>
        </div>
      )}

      {/* MVP note (Cursor / Claude Code) */}
      {integration.mvpNote && (
        <p className="text-xs italic text-muted-foreground">
          {integration.mvpNote}
        </p>
      )}

      {/* Triggered from (outbound) */}
      {integration.triggeredFrom && (
        <p className="text-xs text-muted-foreground">
          Triggered from: {integration.triggeredFrom}
        </p>
      )}

      {/* Action button */}
      <div className="mt-auto pt-1">
        {isConnected ? (
          <Button variant="secondary" size="sm" className="w-full" disabled>
            <Check className="size-3.5" />
            Connected
          </Button>
        ) : integration.comingSoon ? (
          <Button variant="outline" size="sm" className="w-full" disabled>
            Coming Soon
          </Button>
        ) : (
          <Button
            size="sm"
            className="w-full"
            onClick={() => onConnect(integration.id)}
          >
            Connect
          </Button>
        )}
      </div>
    </div>
  )
}
