import { NextResponse } from "next/server"

export async function POST(
  _request: Request,
  {
    params,
  }: { params: Promise<{ id: string; opportunityId: string }> }
) {
  const { id, opportunityId } = await params

  // TODO: Trigger spec generation pipeline
  return NextResponse.json(
    {
      productId: id,
      opportunityId,
      specId: Date.now(),
      status: "generating",
      message:
        "Spec generation started. This typically takes 30-60 seconds.",
    },
    { status: 202 }
  )
}
