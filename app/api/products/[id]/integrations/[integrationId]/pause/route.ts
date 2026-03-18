import { NextResponse } from "next/server"

export async function POST(
  _request: Request,
  { params }: { params: Promise<{ id: string; integrationId: string }> }
) {
  const { id, integrationId } = await params

  // TODO: Pause syncing for this integration in database
  return NextResponse.json({
    productId: id,
    integrationId,
    status: "paused",
    message: "Integration syncing paused.",
  })
}
