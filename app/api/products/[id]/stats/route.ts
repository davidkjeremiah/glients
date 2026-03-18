import { NextResponse } from "next/server"

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params

  // TODO: Replace with real database query
  const stats = {
    productId: id,
    sources: 24,
    insights: 156,
    opportunities: 7,
    specs: 18,
  }

  return NextResponse.json(stats)
}
