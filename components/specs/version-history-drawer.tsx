"use client"

import { Eye, RotateCcw } from "lucide-react"
import { toast } from "sonner"

import { useIsMobile } from "@/hooks/use-mobile"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer"
import type { SpecVersion } from "@/lib/specs-schema"

export function VersionHistoryDrawer({
  open,
  onOpenChange,
  versions,
  currentVersion,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  versions: SpecVersion[]
  currentVersion: number
}) {
  const isMobile = useIsMobile()

  return (
    <Drawer
      open={open}
      onOpenChange={onOpenChange}
      direction={isMobile ? "bottom" : "right"}
    >
      <DrawerContent
        className={
          isMobile
            ? "max-h-[85vh]"
            : "fixed inset-y-0 right-0 w-[380px] rounded-none"
        }
      >
        <DrawerHeader>
          <DrawerTitle>Version History</DrawerTitle>
          <DrawerDescription>
            {versions.length} version{versions.length !== 1 ? "s" : ""}
          </DrawerDescription>
        </DrawerHeader>

        <div className="flex flex-col gap-3 overflow-y-auto px-4 pb-4">
          {[...versions].reverse().map((v) => (
            <div
              key={v.version}
              className="flex flex-col gap-2 rounded-lg border p-3"
            >
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium">v{v.version}</span>
                {v.version === currentVersion && (
                  <Badge
                    variant="secondary"
                    className="bg-emerald-500/15 text-emerald-600 text-xs px-1.5 py-0 dark:text-emerald-400"
                  >
                    Current
                  </Badge>
                )}
              </div>
              <p className="text-muted-foreground text-xs">{v.note}</p>
              <p className="text-muted-foreground text-xs">
                {new Date(v.createdAt).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </p>
              {v.version !== currentVersion && (
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="text-xs"
                    onClick={() =>
                      toast.info(`Viewing v${v.version} (read-only)`)
                    }
                  >
                    <Eye className="size-3.5" />
                    View
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="text-xs"
                    onClick={() =>
                      toast.success(
                        `Restored v${v.version}. Previous version saved as v${currentVersion + 1}.`
                      )
                    }
                  >
                    <RotateCcw className="size-3.5" />
                    Restore
                  </Button>
                </div>
              )}
            </div>
          ))}
        </div>
      </DrawerContent>
    </Drawer>
  )
}
