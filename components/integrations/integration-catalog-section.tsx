"use client"

import { IntegrationCatalogCard } from "@/components/integrations/integration-catalog-card"
import { type CatalogIntegration } from "@/lib/integrations-schema"

export function IntegrationCatalogSection({
  title,
  subtitle,
  integrations,
  categories,
  connectedIds,
  onConnect,
}: {
  title: string
  subtitle: string
  integrations: CatalogIntegration[]
  categories: { value: string; label: string }[]
  connectedIds: Set<string>
  onConnect: (integrationId: string) => void
}) {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-lg font-semibold">{title}</h2>
        <p className="text-sm text-muted-foreground">{subtitle}</p>
      </div>

      {categories.map((category) => {
        const items = integrations.filter(
          (i) => i.category === category.value
        )
        if (items.length === 0) return null

        return (
          <div key={category.value} className="flex flex-col gap-3">
            <h3 className="text-sm font-medium text-muted-foreground">
              {category.label}
            </h3>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((integration) => (
                <IntegrationCatalogCard
                  key={integration.id}
                  integration={integration}
                  isConnected={connectedIds.has(integration.id)}
                  onConnect={onConnect}
                />
              ))}
            </div>
          </div>
        )
      })}
    </div>
  )
}
