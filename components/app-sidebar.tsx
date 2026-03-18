"use client"

import * as React from "react"
import Link from "next/link"
import {
  AudioWaveform,
  Command,
  FileText,
  GalleryVerticalEnd,
  Home,
  Lightbulb,
  MessageCircleQuestion,
  Notebook,
  Plug,
  Rocket,
  ScrollText,
  Send,
  Settings2,
} from "lucide-react"

import { NavMain } from "@/components/nav-main"
import { NavProjects } from "@/components/nav-projects"
import { NavSecondary } from "@/components/nav-secondary"
import { NavUser } from "@/components/nav-user"
import { ProductSwitcher } from "@/components/product-switcher"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"

const data = {
  user: {
    name: "shadcn",
    email: "m@example.com",
    avatar: "/avatars/shadcn.jpg",
  },
  products: [
    {
      name: "Dozeel",
      logo: GalleryVerticalEnd,
      sources: 24,
      insights: 156,
    },
    {
      name: "Feasil",
      logo: AudioWaveform,
      sources: 8,
      insights: 52,
    },
    {
      name: "Korpal",
      logo: Command,
      sources: 12,
      insights: 89,
    },
  ],
  navMain: [
    {
      title: "Home",
      url: "/",
      icon: Home,
    },
    {
      title: "Sources",
      url: "/sources",
      icon: FileText,
    },
    {
      title: "Insights",
      url: "/insights",
      icon: Lightbulb,
      badge: 156,
    },
    {
      title: "Opportunities",
      url: "/opportunities",
      icon: Rocket,
      badge: 7,
    },
    {
      title: "Specs",
      url: "/specs",
      icon: Notebook,
    },
    {
      title: "Ask Glients",
      url: "/ask-glients",
      icon: MessageCircleQuestion,
    },
  ],
  navSecondary: [
    {
      title: "Changelog",
      url: "#",
      icon: ScrollText,
    },
    {
      title: "Feedback",
      url: "#",
      icon: Send,
    },
  ],
  projects: [
    {
      name: "Integrations",
      url: "/integrations",
      icon: Plug,
    },
    {
      name: "Settings",
      url: "/settings",
      icon: Settings2,
    },
  ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="icon" variant="inset" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild tooltip="Glients">
              <Link href="/">
                <div className="bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded-lg">
                  <Command className="size-4" />
                </div>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-medium">Glients</span>
                  <span className="truncate text-xs">Dashboard</span>
                </div>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
        <ProductSwitcher products={data.products} />
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
        <NavProjects projects={data.projects} />
        <NavSecondary items={data.navSecondary} className="mt-auto" />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
    </Sidebar>
  )
}
