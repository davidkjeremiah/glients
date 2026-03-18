"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"

const chartData = [
  { sentiment: "Negative", count: 42, fill: "var(--color-negative)" },
  { sentiment: "Neutral", count: 68, fill: "var(--color-neutral)" },
  { sentiment: "Positive", count: 46, fill: "var(--color-positive)" },
]

const chartConfig = {
  count: {
    label: "Insights",
  },
  negative: {
    label: "Negative",
    color: "var(--destructive)",
  },
  neutral: {
    label: "Neutral",
    color: "var(--chart-2)",
  },
  positive: {
    label: "Positive",
    color: "var(--chart-1)",
  },
} satisfies ChartConfig

export function SentimentDistribution() {
  return (
    <Card className="@container/card">
      <CardHeader>
        <CardTitle>Sentiment Distribution</CardTitle>
        <CardDescription>Insights breakdown by sentiment</CardDescription>
      </CardHeader>
      <CardContent className="px-2 pt-4 sm:px-6 sm:pt-6">
        <ChartContainer
          config={chartConfig}
          className="aspect-auto h-[200px] w-full"
        >
          <BarChart
            data={chartData}
            layout="vertical"
            margin={{ left: 16 }}
          >
            <CartesianGrid horizontal={false} />
            <YAxis
              dataKey="sentiment"
              type="category"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              width={64}
            />
            <XAxis
              type="number"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent />}
            />
            <Bar
              dataKey="count"
              radius={[0, 4, 4, 0]}
            />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
