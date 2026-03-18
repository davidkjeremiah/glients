import { NextResponse } from "next/server"

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params

  // TODO: Replace with real database query
  const activity = [
    {
      type: "source_uploaded",
      item: "Q4-customer-interviews.csv",
      time: "2025-02-06T10:48:00Z",
    },
    {
      type: "source_processed",
      item: "34 insights extracted",
      time: "2025-02-06T10:32:00Z",
    },
    {
      type: "analysis_completed",
      item: "3 new opportunities found",
      time: "2025-02-06T09:00:00Z",
    },
    {
      type: "spec_generated",
      item: "In-app feedback widget",
      time: "2025-02-06T08:00:00Z",
    },
    {
      type: "integration_synced",
      item: "142 messages from Intercom",
      time: "2025-02-06T07:00:00Z",
    },
    {
      type: "source_uploaded",
      item: "support-tickets-jan.pdf",
      time: "2025-02-06T05:00:00Z",
    },
    {
      type: "source_processed",
      item: "21 insights extracted",
      time: "2025-02-06T05:00:00Z",
    },
  ]

  return NextResponse.json({ productId: id, activity })
}
