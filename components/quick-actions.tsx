import Link from "next/link"
import { FileText, Sparkles, MessageCircleQuestion, Plug } from "lucide-react"
import { Button } from "@/components/ui/button"

const actions = [
  {
    label: "Upload Sources",
    icon: FileText,
    href: "/sources",
  },
  {
    label: "Run Analysis",
    icon: Sparkles,
    href: "#",
  },
  {
    label: "Ask Glients",
    icon: MessageCircleQuestion,
    href: "/ask-glients",
  },
  {
    label: "Connect Integration",
    icon: Plug,
    href: "/integrations",
  },
]

export function QuickActions() {
  return (
    <div className="flex flex-wrap gap-3 px-4 lg:px-6">
      {actions.map((action) => (
        <Button
          key={action.label}
          variant="outline"
          size="sm"
          asChild
        >
          <Link href={action.href}>
            <action.icon className="size-4" />
            {action.label}
          </Link>
        </Button>
      ))}
    </div>
  )
}
