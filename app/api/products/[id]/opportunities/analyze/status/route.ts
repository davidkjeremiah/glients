import { NextResponse } from "next/server"

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params

  // TODO: Check actual job status from queue/database
  // This stub always returns a completed state
  return NextResponse.json({
    productId: id,
    status: "complete",
    progress: {
      step: 3,
      totalSteps: 3,
      currentStep: "Ranking and scoring",
    },
    result: {
      totalOpportunities: 7,
      new: 2,
      updated: 3,
      merged: 1,
      removed: 1,
    },
  })
}
