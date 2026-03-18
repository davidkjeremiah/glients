import { NextResponse } from "next/server"

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const body = await request.json()

  // Expected body shape:
  // {
  //   insightIds: number[],
  //   action: "tag" | "link" | "dismiss" | "archive" | "delete",
  //   payload?: { tags?: string[], opportunityId?: number }
  // }

  const { insightIds, action } = body

  if (!insightIds || !Array.isArray(insightIds) || !action) {
    return NextResponse.json(
      { error: "insightIds (array) and action (string) are required" },
      { status: 400 }
    )
  }

  // TODO: Perform bulk operation in database
  return NextResponse.json({
    productId: id,
    action,
    affected: insightIds.length,
    message: `Bulk ${action} applied to ${insightIds.length} insight(s).`,
  })
}
