import { NextResponse } from "next/server"

export async function POST(
  _request: Request,
  { params }: { params: Promise<{ id: string; specId: string }> }
) {
  const { id, specId } = await params

  // TODO: Trigger spec regeneration from linked opportunity
  return NextResponse.json(
    {
      productId: id,
      specId,
      status: "processing",
      message:
        "Spec regeneration started. This will create a new version based on updated evidence.",
    },
    { status: 202 }
  )
}
