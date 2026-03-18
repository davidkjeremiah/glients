import { NextResponse } from "next/server"

import { mockOpportunities } from "@/lib/opportunities-schema"

export async function GET(
  _request: Request,
  {
    params,
  }: { params: Promise<{ id: string; opportunityId: string }> }
) {
  const { id, opportunityId } = await params

  // TODO: Replace with real database query scoped to product `id`
  const opportunity = mockOpportunities.find(
    (o) => o.id === parseInt(opportunityId, 10)
  )

  if (!opportunity) {
    return NextResponse.json(
      { error: "Opportunity not found" },
      { status: 404 }
    )
  }

  return NextResponse.json({
    productId: id,
    opportunity,
  })
}

export async function PATCH(
  request: Request,
  {
    params,
  }: { params: Promise<{ id: string; opportunityId: string }> }
) {
  const { id, opportunityId } = await params
  const body = await request.json()

  // TODO: Update opportunity record in database
  // Supported fields: status (reviewed, dismissed), dismissReason
  return NextResponse.json({
    productId: id,
    opportunityId,
    updated: true,
    changes: body,
    message: "Opportunity updated successfully.",
  })
}
