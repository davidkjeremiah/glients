import { NextResponse } from "next/server"

import { mockSources, mockInsights } from "@/lib/sources-schema"

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string; sourceId: string }> }
) {
  const { id, sourceId } = await params

  // TODO: Replace with real database query scoped to product `id`
  const source = mockSources.find((s) => s.id === parseInt(sourceId, 10))

  if (!source) {
    return NextResponse.json(
      { error: "Source not found" },
      { status: 404 }
    )
  }

  const insights = mockInsights[source.id] ?? []

  return NextResponse.json({
    productId: id,
    source,
    insights,
  })
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string; sourceId: string }> }
) {
  const { id, sourceId } = await params

  // TODO: Delete source record and associated insights from database
  return NextResponse.json({
    productId: id,
    sourceId,
    deleted: true,
    message: "Source and associated insights have been deleted.",
  })
}
