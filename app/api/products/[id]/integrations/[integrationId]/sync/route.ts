import { NextResponse } from "next/server"

export async function POST(
  _request: Request,
  { params }: { params: Promise<{ id: string; integrationId: string }> }
) {
  const { id, integrationId } = await params

  // TODO: Queue sync job for this integration
  return NextResponse.json({
    productId: id,
    integrationId,
    status: "syncing",
    message: "Manual sync initiated. Data will be available shortly.",
  })
}
