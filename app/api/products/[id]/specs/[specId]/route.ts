import { NextResponse } from "next/server"

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string; specId: string }> }
) {
  const { id, specId } = await params

  // TODO: Fetch spec from database
  return NextResponse.json({
    productId: id,
    specId,
    spec: null,
  })
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string; specId: string }> }
) {
  const { id, specId } = await params
  const body = await request.json()

  // TODO: Update spec fields in database
  return NextResponse.json({
    productId: id,
    specId,
    updated: body,
    message: "Spec updated successfully.",
  })
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string; specId: string }> }
) {
  const { id, specId } = await params

  // TODO: Delete spec from database
  return NextResponse.json({
    productId: id,
    specId,
    message: "Spec deleted.",
  })
}
