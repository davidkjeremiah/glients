"use client"

import { MessageSquarePlus, PanelLeftClose, PanelLeftOpen, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { type ChatConversation } from "@/lib/chat-schema"

function groupByDate(conversations: ChatConversation[]) {
  const now = new Date()
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const yesterday = new Date(today.getTime() - 86400000)
  const weekAgo = new Date(today.getTime() - 7 * 86400000)

  const groups: { label: string; items: ChatConversation[] }[] = [
    { label: "Today", items: [] },
    { label: "Yesterday", items: [] },
    { label: "This Week", items: [] },
    { label: "Older", items: [] },
  ]

  for (const conv of conversations) {
    const date = new Date(conv.createdAt)
    if (date >= today) {
      groups[0].items.push(conv)
    } else if (date >= yesterday) {
      groups[1].items.push(conv)
    } else if (date >= weekAgo) {
      groups[2].items.push(conv)
    } else {
      groups[3].items.push(conv)
    }
  }

  return groups.filter((g) => g.items.length > 0)
}

export function ChatHistorySidebar({
  conversations,
  activeId,
  onSelect,
  onNewChat,
  onDelete,
  collapsed,
  onToggleCollapse,
  isMobile = false,
}: {
  conversations: ChatConversation[]
  activeId: string | null
  onSelect: (id: string) => void
  onNewChat: () => void
  onDelete: (id: string) => void
  collapsed: boolean
  onToggleCollapse: () => void
  isMobile?: boolean
}) {
  const groups = groupByDate(conversations)

  if (collapsed && !isMobile) {
    return (
      <div className="flex shrink-0 flex-col items-center gap-2 border-r py-3 px-1.5">
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="size-8"
                onClick={onToggleCollapse}
              >
                <PanelLeftOpen className="size-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent side="right">Expand sidebar</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="size-8"
                onClick={onNewChat}
              >
                <MessageSquarePlus className="size-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent side="right">New Chat</TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>
    )
  }

  return (
    <div className={`flex min-h-0 shrink-0 flex-col ${isMobile ? "w-full" : "w-[200px] border-r"}`}>
      <div className="flex items-center justify-between p-3">
        <p className="text-sm font-medium">Conversations</p>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" className="size-7" onClick={onNewChat}>
            <MessageSquarePlus className="size-4" />
            <span className="sr-only">New Chat</span>
          </Button>
          {!isMobile && (
            <Button variant="ghost" size="icon" className="size-7" onClick={onToggleCollapse}>
              <PanelLeftClose className="size-4" />
              <span className="sr-only">Collapse sidebar</span>
            </Button>
          )}
        </div>
      </div>
      <Separator />
      <div className="flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto p-2">
        {groups.length === 0 && (
          <p className="px-2 py-4 text-center text-xs text-muted-foreground">
            No conversations yet
          </p>
        )}
        {groups.map((group) => (
          <div key={group.label}>
            <p className="px-2 pb-1 pt-3 text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
              {group.label}
            </p>
            {group.items.map((conv) => (
              <div
                key={conv.id}
                className={`group relative flex items-center rounded-md transition-colors hover:bg-accent ${
                  activeId === conv.id
                    ? "bg-accent font-medium"
                    : "text-muted-foreground"
                }`}
              >
                <button
                  onClick={() => onSelect(conv.id)}
                  className="w-full truncate px-2 py-1.5 text-left text-sm"
                >
                  {conv.title}
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    onDelete(conv.id)
                  }}
                  className="absolute right-1 flex size-5 shrink-0 items-center justify-center rounded opacity-0 transition-opacity hover:bg-muted group-hover:opacity-100"
                >
                  <X className="size-3" />
                  <span className="sr-only">Delete</span>
                </button>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
