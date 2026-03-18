import { NextResponse } from "next/server"

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string; specId: string }> }
) {
  const { id, specId } = await params
  const body = await request.json()
  const format = body.format || "markdown"

  // TODO: Fetch spec and build export in requested format
  return NextResponse.json({
    productId: id,
    specId,
    format,
    content: "# Feature Spec\n\nPlaceholder content.",
  })
}
