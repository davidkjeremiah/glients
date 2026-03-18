import { NextResponse } from "next/server"

import { mockInsights } from "@/lib/insights-schema"

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const url = new URL(request.url)

  // Query params
  const type = url.searchParams.get("type")
  const sentiment = url.searchParams.get("sentiment")
  const sourceId = url.searchParams.get("source_id")
  const tag = url.searchParams.get("tag")
  const search = url.searchParams.get("search")
  const sort = url.searchParams.get("sort") ?? "newest"
  const page = parseInt(url.searchParams.get("page") ?? "1", 10)
  const limit = parseInt(url.searchParams.get("limit") ?? "20", 10)

  // TODO: Replace with real database query scoped to product `id`
  let results = [...mockInsights]

  // Filter by category type
  if (type) {
    results = results.filter((i) => i.category === type)
  }

  // Filter by sentiment
  if (sentiment) {
    results = results.filter((i) => i.sentiment === sentiment)
  }

  // Filter by source
  if (sourceId) {
    results = results.filter((i) => i.source.id === parseInt(sourceId, 10))
  }

  // Filter by tag
  if (tag) {
    results = results.filter((i) => i.tags.includes(tag))
  }

  // Search
  if (search) {
    const q = search.toLowerCase()
    results = results.filter(
      (i) =>
        i.title.toLowerCase().includes(q) ||
        i.quote.toLowerCase().includes(q) ||
        i.tags.some((t) => t.toLowerCase().includes(q))
    )
  }

  // Sort
  results.sort((a, b) => {
    switch (sort) {
      case "oldest":
        return (
          new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
        )
      case "confidence_high":
        return b.confidence - a.confidence
      case "confidence_low":
        return a.confidence - b.confidence
      default:
        return (
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        )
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
