import { NextResponse } from "next/server"

export async function POST(request: Request) {
  const body = await request.json()

  // TODO: Store integration request in database, notify team
  return NextResponse.json(
    {
      received: true,
      toolName: body.tool_name,
      message: "Thanks for your request! We'll review it and update you.",
    },
    { status: 201 }
  )
}
