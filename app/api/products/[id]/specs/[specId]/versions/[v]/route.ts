import { NextResponse } from "next/server"

export async function GET(
  _request: Request,
  {
    params,
  }: { params: Promise<{ id: string; specId: string; v: string }> }
) {
  const { id, specId, v } = await params

  // TODO: Fetch specific version snapshot from database
  return NextResponse.json({
    productId: id,
    specId,
    version: parseInt(v, 10),
    snapshot: null,
  })
}
