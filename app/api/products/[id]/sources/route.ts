import { NextResponse } from "next/server"

import { mockSources } from "@/lib/sources-schema"

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const url = new URL(request.url)

  // Query params
  const type = url.searchParams.get("type")
  const status = url.searchParams.get("status")
  const sortBy = url.searchParams.get("sortBy") ?? "uploadedAt"
  const order = url.searchParams.get("order") ?? "desc"
  const page = parseInt(url.searchParams.get("page") ?? "1", 10)
  const pageSize = parseInt(url.searchParams.get("pageSize") ?? "10", 10)

  // TODO: Replace with real database query scoped to product `id`
  let results = [...mockSources]

  // Filter
  if (type) {
    results = results.filter((s) => s.type === type)
  }
  if (status) {
    results = results.filter((s) => s.status === status)
  }

  // Sort
  results.sort((a, b) => {
    const aVal = a[sortBy as keyof typeof a] ?? ""
    const bVal = b[sortBy as keyof typeof b] ?? ""
    if (aVal < bVal) return order === "asc" ? -1 : 1
    if (aVal > bVal) return order === "asc" ? 1 : -1
    return 0
  })

  // Paginate
  const total = results.length
  const start = (page - 1) * pageSize
  const items = results.slice(start, start + pageSize)

  return NextResponse.json({
    productId: id,
    items,
    total,
    page,
    pageSize,
    totalPages: Math.ceil(total / pageSize),
  })
}

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params

  // TODO: Handle multipart form upload, store file, create source record
  const formData = await request.formData()
  const file = formData.get("file")

  if (!file) {
    return NextResponse.json({ error: "No file provided" }, { status: 400 })
  }

  const stub = {
    productId: id,
    id: Date.now(),
    name: file instanceof File ? file.name : "unknown",
    status: "uploading",
    message: "Source upload received. Processing will begin shortly.",
  }

  return NextResponse.json(stub, { status: 201 })
}
