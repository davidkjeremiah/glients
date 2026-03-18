import { NextResponse } from "next/server"

import { fallbackResponses, mockConversations } from "@/lib/chat-schema"

let fallbackIndex = 0

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params

  let body: {
    conversation_id?: string
    message: string
    context?: { type: "opportunity" | "insight" | "source"; id: string }
  }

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

  // Resolve or create conversation
  const conversationId =
    body.conversation_id ?? `conv_${Date.now()}`
  const isNewConversation = !body.conversation_id

  // TODO: Replace with real AI pipeline
  // 1. Retrieve relevant chunks from vector store
  // 2. Build prompt with context + conversation history
  // 3. Stream response via SSE
  const fallback =
    fallbackResponses[fallbackIndex % fallbackResponses.length]
  fallbackIndex++

  const response = {
    productId: id,
    conversation_id: conversationId,
    is_new_conversation: isNewConversation,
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
  }

  return NextResponse.json(response)
}
