"use client"

import dynamic from "next/dynamic"
import { Bell, Search } from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"
import { Separator } from "@/components/ui/separator"
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"

const AppSidebar = dynamic(
  () => import("@/components/app-sidebar").then((mod) => mod.AppSidebar),
  { ssr: false }
)

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset className="border-none shadow-none">
        <header className="flex h-16 shrink-0 items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <SidebarTrigger className="-ml-1" />
            <Separator
              orientation="vertical"
              className="mr-2 data-[orientation=vertical]:h-4"
            />
          </div>
          <div className="flex items-center gap-2">
            <button className="flex h-9 items-center gap-2 rounded-md border px-3 text-sm text-muted-foreground hover:bg-secondary hover:text-foreground dark:hover:bg-input/50">
              <Search className="size-4" />
              <span className="hidden md:inline">Search...</span>
              <kbd className="pointer-events-none hidden h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground md:inline-flex">
                <span className="text-xs">⌘</span>K
              </kbd>
            </button>
            <ThemeToggle />
            <button className="flex size-9 items-center justify-center rounded-md hover:bg-accent">
              <Bell className="size-4" />
            </button>
          </div>
        </header>
        {children}
      </SidebarInset>
    </SidebarProvider>
  )
}
