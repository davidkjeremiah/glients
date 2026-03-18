"use client"

import { SectionCards } from "@/components/section-cards"
import { InsightTrendChart } from "@/components/chart-area-interactive"
import { RecentActivity } from "@/components/recent-activity"
import { TopOpportunities } from "@/components/top-opportunities"
import { SentimentDistribution } from "@/components/sentiment-distribution"
import { QuickActions } from "@/components/quick-actions"

function getGreeting() {
  const hour = new Date().getHours()
  if (hour < 12) return "Good morning"
  if (hour < 17) return "Good afternoon"
  return "Good evening"
}

export default function HomePage() {
  return (
    <div className="@container/main flex flex-1 flex-col gap-6">
      <div className="flex flex-col gap-1 px-4 py-4 lg:px-6">
        <h1 className="text-2xl font-semibold tracking-tight">
          {getGreeting()}, shadcn
        </h1>
        <p className="text-sm text-muted-foreground">
          Here&apos;s what&apos;s happening with Dozeel
        </p>
      </div>
      <SectionCards />
      <QuickActions />
      <div className="grid grid-cols-1 gap-4 px-4 lg:grid-cols-5 lg:px-6">
        <div className="lg:col-span-3">
          <InsightTrendChart />
        </div>
        <div className="lg:col-span-2">
          <RecentActivity />
        </div>
      </div>
      <div className="grid grid-cols-1 gap-4 px-4 lg:grid-cols-5 lg:px-6">
        <div className="lg:col-span-3 [&>*]:h-full">
          <TopOpportunities />
        </div>
        <div className="lg:col-span-2">
          <SentimentDistribution />
        </div>
      </div>
    </div>
  )
}
