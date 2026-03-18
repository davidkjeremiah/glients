import { NextResponse } from "next/server"

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const url = new URL(request.url)
  const filter = url.searchParams.get("filter") || "all"

  // TODO: Query database for specs belonging to product
  return NextResponse.json({
    productId: id,
    filter,
    specs: [],
    total: 0,
  })
}

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const body = await request.json()

  // TODO: Create blank spec in database
  return NextResponse.json(
    {
      productId: id,
      spec: {
        id: Date.now(),
        title: body.title || "Untitled Spec",
        status: "draft",
        version: 1,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      message: "Blank spec created successfully.",
    },
    { status: 201 }
  )
}
