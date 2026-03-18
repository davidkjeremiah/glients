import {
  Upload,
  CheckCircle2,
  Lightbulb,
  FileText,
  RefreshCw,
} from "lucide-react"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

const activities = [
  {
    icon: Upload,
    action: "Source uploaded",
    item: "Q4-customer-interviews.csv",
    time: "12 min ago",
  },
  {
    icon: CheckCircle2,
    action: "Source finished processing",
    item: "34 insights extracted",
    time: "28 min ago",
  },
  {
    icon: Lightbulb,
    action: "Analysis completed",
    item: "3 new opportunities found",
    time: "1h ago",
  },
  {
    icon: FileText,
    action: "Spec generated",
    item: "In-app feedback widget",
    time: "2h ago",
  },
  {
    icon: RefreshCw,
    action: "Integration synced",
    item: "142 messages from Intercom",
    time: "3h ago",
  },
  {
    icon: Upload,
    action: "Source uploaded",
    item: "support-tickets-jan.pdf",
    time: "5h ago",
  },
  {
    icon: CheckCircle2,
    action: "Source finished processing",
    item: "21 insights extracted",
    time: "5h ago",
  },
]

export function RecentActivity() {
  return (
    <Card className="@container/card">
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
        <CardDescription>Latest actions across Dozeel</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="max-h-[304px] space-y-4 overflow-y-auto pr-2">
          {activities.map((activity, i) => (
            <div key={i} className="flex items-start gap-3">
              <div className="flex size-8 shrink-0 items-center justify-center rounded-md bg-muted">
                <activity.icon className="size-4 text-muted-foreground" />
              </div>
              <div className="flex-1 space-y-0.5">
                <p className="text-sm font-medium leading-tight">
                  {activity.action}
                </p>
                <p className="text-sm text-muted-foreground">
                  {activity.item}
                </p>
              </div>
              <span className="shrink-0 text-xs text-muted-foreground">
                {activity.time}
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
