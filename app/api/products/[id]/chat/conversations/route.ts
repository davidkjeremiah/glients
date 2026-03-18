import { NextResponse } from "next/server"

import { mockConversations } from "@/lib/chat-schema"

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const url = new URL(request.url)

  const page = parseInt(url.searchParams.get("page") ?? "1", 10)
  const limit = parseInt(url.searchParams.get("limit") ?? "20", 10)

  // TODO: Replace with real database query scoped to product `id`
  const sorted = [...mockConversations].sort(
    (a, b) =>
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  )

  const total = sorted.length
  const start = (page - 1) * limit
  const items = sorted.slice(start, start + limit).map((conv) => ({
    id: conv.id,
    title: conv.title,
    created_at: conv.createdAt,
    message_count: conv.messages.length,
    last_message_at:
      conv.messages[conv.messages.length - 1]?.timestamp ?? conv.createdAt,
  }))

  return NextResponse.json({
    productId: id,
    items,
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit),
  })
}
