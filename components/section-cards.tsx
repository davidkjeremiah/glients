import { IconTrendingUp } from "@tabler/icons-react"
import Link from "next/link"

import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

const cards = [
  {
    label: "Sources",
    value: "24",
    badge: "+3 this week",
    footer: "3 added this week",
    sub: "Connected data sources",
    href: "/sources",
  },
  {
    label: "Insights",
    value: "156",
    badge: "+12 new",
    footer: "12 new since last analysis",
    sub: "Total extracted insights",
    href: "/insights",
  },
  {
    label: "Opportunities",
    value: "7",
    badge: "5 high",
    footer: "5 high confidence",
    sub: "Active opportunities",
    href: "/opportunities",
  },
  {
    label: "Specs",
    value: "18",
    badge: "3 drafts",
    footer: "3 drafts in progress",
    sub: "Total specifications",
    href: "/specs",
  },
]

export function SectionCards() {
  return (
    <div className="*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card grid grid-cols-1 gap-4 px-4 *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:shadow-xs lg:px-6 @xl/main:grid-cols-2 @5xl/main:grid-cols-4">
      {cards.map((card) => (
        <Link key={card.label} href={card.href} className="group">
          <Card className="@container/card transition-colors group-hover:border-primary/40">
            <CardHeader>
              <CardDescription>{card.label}</CardDescription>
              <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
                {card.value}
              </CardTitle>
              <CardAction>
                <Badge variant="outline">
                  <IconTrendingUp />
                  {card.badge}
                </Badge>
              </CardAction>
            </CardHeader>
            <CardFooter className="flex-col items-start gap-1.5 text-sm">
              <div className="line-clamp-1 flex gap-2 font-medium">
                {card.footer} <IconTrendingUp className="size-4" />
              </div>
              <div className="text-muted-foreground">{card.sub}</div>
            </CardFooter>
          </Card>
        </Link>
      ))}
    </div>
  )
}
