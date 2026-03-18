import { NextResponse } from "next/server"

import { mockInsights } from "@/lib/insights-schema"

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string; insightId: string }> }
) {
  const { id, insightId } = await params

  // TODO: Replace with real database query scoped to product `id`
  const insight = mockInsights.find((i) => i.id === parseInt(insightId, 10))

  if (!insight) {
    return NextResponse.json(
      { error: "Insight not found" },
      { status: 404 }
    )
  }

  // Related insights from the same source
  const related = mockInsights.filter(
    (i) => i.source.id === insight.source.id && i.id !== insight.id
  )

  return NextResponse.json({
    productId: id,
    insight,
    related,
  })
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string; insightId: string }> }
) {
  const { id, insightId } = await params
  const body = await request.json()

  // TODO: Update insight record in database
  // Supported fields: tags, category, starred, status (dismissed/archived)
  return NextResponse.json({
    productId: id,
    insightId,
    updated: true,
    changes: body,
    message: "Insight updated successfully.",
  })
}
