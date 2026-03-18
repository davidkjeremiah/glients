import { NextResponse } from "next/server"

import { fallbackResponses, mockConversations } from "@/lib/chat-schema"

let fallbackIndex = 0

export async function POST(
  request: Request,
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

  let body: { message: string }

  try {
    body = await request.json()
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON body" },
      { status: 400 }
    )
  }

  if (!body.message || typeof body.message !== "string") {
    return NextResponse.json(
      { error: "message is required and must be a string" },
      { status: 400 }
    )
  }

  // TODO: Replace with real AI pipeline
  const fallback =
    fallbackResponses[fallbackIndex % fallbackResponses.length]
  fallbackIndex++

  return NextResponse.json({
    productId: id,
    conversation_id: convId,
    response: fallback.content,
    citations: (fallback.citations ?? []).map((c) => ({
      index: c.index,
      insight_id: c.insightId ?? null,
      source_name: c.sourceName,
      quote: c.quote,
      type: c.sourceType,
    })),
    suggested_followups: fallback.followUps ?? [],
    actions: (fallback.actions ?? []).map((a) => ({
      type: a.icon === "file-text" ? "generate_spec" : a.icon === "rocket" ? "view_opportunity" : a.label.toLowerCase().replace(/\s+/g, "_"),
      label: a.label,
      params: {},
    })),
  })
}
