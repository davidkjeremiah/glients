import { NextResponse } from "next/server"

import { mockOpportunities } from "@/lib/opportunities-schema"

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const url = new URL(request.url)

  // Query params
  const filter = url.searchParams.get("filter") ?? "all"
  const sort = url.searchParams.get("sort") ?? "recommended"
  const page = parseInt(url.searchParams.get("page") ?? "1", 10)
  const limit = parseInt(url.searchParams.get("limit") ?? "20", 10)

  // TODO: Replace with real database query scoped to product `id`
  let results = [...mockOpportunities]

  // Filter
  switch (filter) {
    case "all":
      results = results.filter((o) => o.status !== "dismissed")
      break
    case "high_confidence":
      results = results.filter(
        (o) => o.confidence > 80 && o.status !== "dismissed"
      )
      break
    case "new":
      results = results.filter((o) => o.status === "new")
      break
    case "has_spec":
      results = results.filter(
        (o) => o.specId != null && o.status !== "dismissed"
      )
      break
    case "dismissed":
      results = results.filter((o) => o.status === "dismissed")
      break
  }

  // Sort
  const impactOrder: Record<string, number> = { high: 3, medium: 2, low: 1 }
  const effortOrder: Record<string, number> = { low: 3, medium: 2, high: 1 }

  results.sort((a, b) => {
    switch (sort) {
      case "confidence":
        return b.confidence - a.confidence
      case "impact":
        return (impactOrder[b.impact] ?? 0) - (impactOrder[a.impact] ?? 0)
      case "effort":
        return (effortOrder[b.effort] ?? 0) - (effortOrder[a.effort] ?? 0)
      case "evidence":
        return b.sourceCount - a.sourceCount
      case "newest":
        return (
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        )
      default: {
        const scoreA =
          a.confidence * 0.4 + (impactOrder[a.impact] ?? 0) * 15 + a.sourceCount * 3
        const scoreB =
          b.confidence * 0.4 + (impactOrder[b.impact] ?? 0) * 15 + b.sourceCount * 3
        return scoreB - scoreA
      }
    }
  })

  // Paginate
  const total = results.length
  const start = (page - 1) * limit
  const items = results.slice(start, start + limit)

  return NextResponse.json({
    productId: id,
    items,
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit),
  })
}
