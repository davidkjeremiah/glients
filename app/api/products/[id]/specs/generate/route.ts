import { NextResponse } from "next/server"

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const body = await request.json()

  // TODO: Generate spec from opportunity data using AI
  return NextResponse.json(
    {
      productId: id,
      opportunityId: body.opportunityId,
      status: "processing",
      message:
        "Spec generation started from opportunity. This may take a moment.",
    },
    { status: 202 }
  )
}
