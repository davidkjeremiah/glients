import { NextResponse } from "next/server"

import {
  mockActiveConnections,
  mockSyncLogs,
  mockConfigFields,
} from "@/lib/integrations-schema"

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string; integrationId: string }> }
) {
  const { id, integrationId } = await params

  // TODO: Fetch real integration detail from database
  const connection = mockActiveConnections.find(
    (c) => c.integrationId === integrationId
  )
  const logs = mockSyncLogs[connection?.id ?? ""] ?? []
  const config = mockConfigFields[integrationId] ?? []

  return NextResponse.json({
    productId: id,
    integrationId,
    connection: connection ?? null,
    config,
    syncStats: connection
      ? {
          lastSyncAt: connection.lastSyncAt,
          syncFrequency: connection.syncFrequency,
          itemsSynced: connection.itemsSynced,
        }
      : null,
    logs,
  })
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string; integrationId: string }> }
) {
  const { id, integrationId } = await params
  const body = await request.json()

  // TODO: Update integration config in database
  return NextResponse.json({
    productId: id,
    integrationId,
    updated: true,
    config: body,
    message: "Integration configuration updated.",
  })
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string; integrationId: string }> }
) {
  const { id, integrationId } = await params

  // TODO: Revoke OAuth tokens, clean up webhooks, remove connection
  return NextResponse.json({
    productId: id,
    integrationId,
    disconnected: true,
    message:
      "Integration disconnected. Data already ingested has been preserved.",
  })
}
