import { NextResponse } from "next/server"

import { mockSyncLogs, mockActiveConnections } from "@/lib/integrations-schema"

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string; integrationId: string }> }
) {
  const { id, integrationId } = await params
  const url = new URL(request.url)

  const page = parseInt(url.searchParams.get("page") ?? "1", 10)
  const limit = parseInt(url.searchParams.get("limit") ?? "20", 10)

  // TODO: Replace with real database query
  // Find the connection for this integration
  const connection = mockActiveConnections.find(
    (c) => c.integrationId === integrationId
  )
  const logs = connection ? (mockSyncLogs[connection.id] ?? []) : []

  const total = logs.length
  const start = (page - 1) * limit
  const items = logs.slice(start, start + limit)

  return NextResponse.json({
    productId: id,
    integrationId,
    items,
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit),
  })
}
