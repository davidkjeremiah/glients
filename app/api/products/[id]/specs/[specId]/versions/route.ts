import { NextResponse } from "next/server"

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string; specId: string }> }
) {
  const { id, specId } = await params

  // TODO: Fetch version history from database
  return NextResponse.json({
    productId: id,
    specId,
    versions: [],
    total: 0,
  })
}
