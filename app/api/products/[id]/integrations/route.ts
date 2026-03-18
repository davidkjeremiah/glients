import { NextResponse } from "next/server"

import {
  mockActiveConnections,
  mockInboundIntegrations,
  mockOutboundIntegrations,
} from "@/lib/integrations-schema"

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const url = new URL(request.url)

  const direction = url.searchParams.get("direction")
  const category = url.searchParams.get("category")

  // TODO: Replace with real database query scoped to product `id`
  let catalog = [...mockInboundIntegrations, ...mockOutboundIntegrations]

  if (direction) {
    catalog = catalog.filter((i) => i.direction === direction)
  }
  if (category) {
    catalog = catalog.filter((i) => i.category === category)
  }

  return NextResponse.json({
    productId: id,
    catalog,
    connections: mockActiveConnections,
  })
}

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const body = await request.json()

  // TODO: Validate tool name, initiate OAuth flow or API key validation
  const connection = {
    id: `conn_${Date.now()}`,
    tool: body.tool,
    status: "connected",
    connectedAt: new Date().toISOString(),
    message: "Integration connected. Initial sync will begin shortly.",
  }

  return NextResponse.json(
    { productId: id, connection },
    { status: 201 }
  )
}
