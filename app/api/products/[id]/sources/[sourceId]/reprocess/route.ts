import { NextResponse } from "next/server"

export async function POST(
  _request: Request,
  { params }: { params: Promise<{ id: string; sourceId: string }> }
) {
  const { id, sourceId } = await params

  // TODO: Queue re-extraction job for this source
  return NextResponse.json({
    productId: id,
    sourceId,
    status: "processing",
    message: "Source has been queued for re-processing.",
  })
}
