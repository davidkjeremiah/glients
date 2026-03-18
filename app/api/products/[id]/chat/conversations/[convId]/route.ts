import { NextResponse } from "next/server"

import { mockConversations } from "@/lib/chat-schema"

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string; convId: string }> }
) {
  const { id, convId } = await params

  // TODO: Replace with real database query scoped to product `id`
  const conversation = mockConversations.find((c) => c.id === convId)

  if (!conversation) {
    return NextResponse.json(
      { error: "Conversation not found" },
      { status: 404 }
    )
  }

  return NextResponse.json({
    productId: id,
    id: conversation.id,
    title: conversation.title,
    created_at: conversation.createdAt,
    messages: conversation.messages.map((m) => ({
      id: m.id,
      role: m.role,
      content: m.content,
      citations: m.citations?.map((c) => ({
        index: c.index,
        insight_id: c.insightId ?? null,
        source_name: c.sourceName,
        quote: c.quote,
        type: c.sourceType,
      })),
      follow_ups: m.followUps,
      actions: m.actions?.map((a) => ({
        type: a.icon === "file-text" ? "generate_spec" : a.icon === "rocket" ? "view_opportunity" : a.label.toLowerCase().replace(/\s+/g, "_"),
        label: a.label,
        params: {},
      })),
      timestamp: m.timestamp,
    })),
  })
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string; convId: string }> }
) {
  const { id, convId } = await params

  // TODO: Replace with real database deletion scoped to product `id`
  const conversation = mockConversations.find((c) => c.id === convId)

  if (!conversation) {
    return NextResponse.json(
      { error: "Conversation not found" },
      { status: 404 }
    )
  }

  return NextResponse.json({
    productId: id,
    deleted: true,
    conversation_id: convId,
  })
}
