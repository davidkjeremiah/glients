import { NextResponse } from "next/server"

export async function POST(
  _request: Request,
  { params }: { params: Promise<{ id: string; integrationId: string }> }
) {
  const { id, integrationId } = await params

  // TODO: Revoke OAuth tokens, clean up webhooks
  return NextResponse.json({
    productId: id,
    integrationId,
    disconnected: true,
    message:
      "Integration disconnected. Data already ingested has been preserved.",
  })
}
