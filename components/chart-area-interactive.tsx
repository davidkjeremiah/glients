"use client"

import { CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts"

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
  { week: "Jan 6", painPoints: 8, featureRequests: 5, praise: 3 },
  { week: "Jan 13", painPoints: 12, featureRequests: 7, praise: 5 },
  { week: "Jan 20", painPoints: 10, featureRequests: 11, praise: 4 },
  { week: "Jan 27", painPoints: 15, featureRequests: 9, praise: 6 },
  { week: "Feb 3", painPoints: 18, featureRequests: 14, praise: 8 },
  { week: "Feb 10", painPoints: 14, featureRequests: 16, praise: 10 },
]

const chartConfig = {
  painPoints: {
    label: "Pain Points",
    color: "var(--chart-1)",
  },
  featureRequests: {
    label: "Feature Requests",
    color: "var(--chart-2)",
  },
  praise: {
    label: "Praise",
    color: "var(--chart-4)",
  },
} satisfies ChartConfig

export function InsightTrendChart() {
  return (
    <Card className="@container/card">
      <CardHeader>
        <CardTitle>Insight Trend</CardTitle>
        <CardDescription>Insights extracted over the last 6 weeks</CardDescription>
      </CardHeader>
      <CardContent className="px-2 pt-4 sm:px-6 sm:pt-6">
        <ChartContainer
          config={chartConfig}
          className="aspect-auto h-[280px] w-full"
        >
          <LineChart data={chartData}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="week"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              width={32}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="dot" className="min-w-[12rem]" />}
            />
            <Line
              dataKey="painPoints"
              type="monotone"
              stroke="var(--color-painPoints)"
              strokeWidth={2}
              dot={{ r: 3 }}
              activeDot={{ r: 5 }}
            />
            <Line
              dataKey="featureRequests"
              type="monotone"
              stroke="var(--color-featureRequests)"
              strokeWidth={2}
              dot={{ r: 3 }}
              activeDot={{ r: 5 }}
            />
            <Line
              dataKey="praise"
              type="monotone"
              stroke="var(--color-praise)"
              strokeWidth={2}
              dot={{ r: 3 }}
              activeDot={{ r: 5 }}
            />
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
