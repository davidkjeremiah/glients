"use client"

import {
  FileSpreadsheet,
  Github,
  HardDrive,
  Hash,
  Mail,
  NotebookText,
} from "lucide-react"
import { IconHeadset, IconMessageChatbot } from "@tabler/icons-react"

import { cn } from "@/lib/utils"

const LUCIDE_ICONS: Record<
  string,
  React.ComponentType<{ className?: string }>
> = {
  Hash,
  Github,
  NotebookText,
  HardDrive,
  FileSpreadsheet,
  Mail,
}

const TABLER_ICONS: Record<
  string,
  React.ComponentType<{ className?: string; size?: number }>
> = {
  IconMessageChatbot,
  IconHeadset,
}

const SIZE_MAP = {
  sm: { wrapper: "size-8", icon: "size-4", text: "text-xs" },
  md: { wrapper: "size-10", icon: "size-5", text: "text-sm" },
  lg: { wrapper: "size-12", icon: "size-6", text: "text-base" },
}

export function IntegrationLogo({
  iconType,
  iconName,
  iconColor,
  size = "md",
  className,
}: {
  iconType: "lucide" | "tabler" | "letter"
  iconName: string
  iconColor: string
  size?: "sm" | "md" | "lg"
  className?: string
}) {
  const s = SIZE_MAP[size]

  if (iconType === "lucide") {
    const Icon = LUCIDE_ICONS[iconName]
    if (Icon) {
      return (
        <div
          className={cn(
            "flex shrink-0 items-center justify-center rounded-lg bg-muted",
            s.wrapper,
            className
          )}
        >
          <Icon className={cn("text-muted-foreground", s.icon)} />
        </div>
      )
    }
  }

  if (iconType === "tabler") {
    const Icon = TABLER_ICONS[iconName]
    if (Icon) {
      return (
        <div
          className={cn(
            "flex shrink-0 items-center justify-center rounded-lg bg-muted",
            s.wrapper,
            className
          )}
        >
          <Icon className={cn("text-muted-foreground", s.icon)} />
        </div>
      )
    }
  }

  // Letter avatar fallback
  return (
    <div
      className={cn(
        "flex shrink-0 items-center justify-center rounded-lg font-semibold text-white",
        s.wrapper,
        s.text,
        iconColor,
        className
      )}
    >
      {iconName}
    </div>
  )
}
