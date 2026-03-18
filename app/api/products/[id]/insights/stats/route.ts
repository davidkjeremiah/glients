import { NextResponse } from "next/server"

import { mockInsights } from "@/lib/insights-schema"

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params

  // TODO: Replace with real database query scoped to product `id`
  const counts = mockInsights.reduce(
    (acc, insight) => {
      acc[insight.category] = (acc[insight.category] || 0) + 1
      return acc
    },
    {} as Record<string, number>
  )

  return NextResponse.json({
    productId: id,
    total: mockInsights.length,
    byCategory: counts,
  })
}
