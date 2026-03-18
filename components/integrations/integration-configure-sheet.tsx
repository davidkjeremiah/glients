"use client"

import {
  AlertTriangle,
  Check,
  Circle,
  Clock,
  Pause,
  Play,
  Unplug,
  X,
} from "lucide-react"
import { toast } from "sonner"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { IntegrationLogo } from "@/components/integrations/integration-logo"
import {
  type ActiveConnection,
  type ConfigField,
  type SyncLogEntry,
  connectionStatusDotClass,
  mockConfigFields,
  mockSyncLogs,
  protocolBadgeClass,
  statusLabel,
} from "@/lib/integrations-schema"

function ConfigFieldRenderer({ field }: { field: ConfigField }) {
  switch (field.type) {
    case "text":
      return (
        <div className="flex flex-col gap-1.5">
          <Label className="text-xs">{field.label}</Label>
          <Input
            defaultValue={field.value as string}
            placeholder={field.placeholder}
            className="h-8 text-sm"
          />
          {field.helpText && (
            <p className="text-[10px] text-muted-foreground">
              {field.helpText}
            </p>
          )}
        </div>
      )

    case "select":
      return (
        <div className="flex flex-col gap-1.5">
          <Label className="text-xs">{field.label}</Label>
          <Select defaultValue={field.value as string}>
            <SelectTrigger className="h-8 text-sm">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {field.options?.map((opt) => (
                <SelectItem key={opt.value} value={opt.value}>
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      )

    case "multiselect":
      return (
        <div className="flex flex-col gap-1.5">
          <Label className="text-xs">{field.label}</Label>
          <div className="flex flex-col gap-2 rounded-md border p-2">
            {field.options?.map((opt) => {
              const checked = Array.isArray(field.value) && field.value.includes(opt.value)
              return (
                <label
                  key={opt.value}
                  className="flex items-center gap-2 text-sm"
                >
                  <Checkbox defaultChecked={checked} />
                  {opt.label}
                </label>
              )
            })}
          </div>
        </div>
      )

    case "toggle":
      return (
        <label className="flex items-center gap-2">
          <Checkbox defaultChecked={field.value as boolean} />
          <span className="text-sm">{field.label}</span>
        </label>
      )

    default:
      return null
  }
}

function SyncLogRow({ entry }: { entry: SyncLogEntry }) {
  const statusIcon =
    entry.status === "success" ? (
      <Check className="size-3.5 text-emerald-500" />
    ) : entry.status === "partial" ? (
      <AlertTriangle className="size-3.5 text-amber-500" />
    ) : (
      <X className="size-3.5 text-red-500" />
    )

  const time = new Date(entry.timestamp).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  })

  return (
    <div className="flex items-start gap-2 py-2">
      <div className="mt-0.5">{statusIcon}</div>
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <div className="flex items-center gap-2 text-xs">
          <span className="font-medium">{time}</span>
          <span className="text-muted-foreground">
            {entry.itemsProcessed} processed
            {entry.itemsFailed > 0 && ` · ${entry.itemsFailed} failed`}
          </span>
          <span className="text-muted-foreground">{entry.duration}</span>
        </div>
        {entry.details && (
          <p className="text-[11px] text-muted-foreground">{entry.details}</p>
        )}
      </div>
    </div>
  )
}

export function IntegrationConfigureSheet({
  connection,
  open,
  onOpenChange,
  onDisconnect,
  onPause,
}: {
  connection: ActiveConnection | null
  open: boolean
  onOpenChange: (open: boolean) => void
  onDisconnect: (connectionId: string) => void
  onPause: (connectionId: string) => void
}) {
  if (!connection) return null

  const configFields = mockConfigFields[connection.integrationId] ?? []
  const syncLogs = mockSyncLogs[connection.id] ?? []
  const isPaused = connection.status === "paused"

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="w-full overflow-y-auto sm:w-[420px] sm:max-w-[420px]"
      >
        <SheetHeader>
          <div className="flex items-center gap-3">
            <IntegrationLogo
              iconType={connection.iconType}
              iconName={connection.iconName}
              iconColor={connection.iconColor}
              size="sm"
            />
            <div>
              <SheetTitle>{connection.name}</SheetTitle>
              <SheetDescription className="flex items-center gap-2">
                <Badge
                  variant="outline"
                  className={`text-[10px] ${protocolBadgeClass(connection.protocol)}`}
                >
                  {connection.protocol.toUpperCase()}
                </Badge>
                <span className="flex items-center gap-1">
                  <span
                    className={`size-1.5 rounded-full ${connectionStatusDotClass(connection.status)}`}
                  />
                  <span className="text-xs">
                    {statusLabel(connection.status)}
                  </span>
                </span>
              </SheetDescription>
            </div>
          </div>
        </SheetHeader>

        <div className="px-4 pb-6">
          <Tabs defaultValue="settings">
            <TabsList className="w-full">
              <TabsTrigger value="settings" className="flex-1">
                Settings
              </TabsTrigger>
              <TabsTrigger value="logs" className="flex-1">
                Sync History
              </TabsTrigger>
              <TabsTrigger value="danger" className="flex-1">
                Danger Zone
              </TabsTrigger>
            </TabsList>

            <TabsContent value="settings" className="flex flex-col gap-4 pt-4">
              {configFields.length > 0 ? (
                <>
                  {configFields.map((field) => (
                    <ConfigFieldRenderer key={field.id} field={field} />
                  ))}
                  <Button
                    size="sm"
                    className="mt-2 w-fit"
                    onClick={() => {
                      toast.success("Configuration saved")
                      onOpenChange(false)
                    }}
                  >
                    Save Changes
                  </Button>
                </>
              ) : (
                <p className="py-4 text-center text-sm text-muted-foreground">
                  No configurable settings for this integration.
                </p>
              )}
            </TabsContent>

            <TabsContent value="logs" className="flex flex-col pt-4">
              {syncLogs.length > 0 ? (
                <div className="flex flex-col divide-y">
                  {syncLogs.map((entry) => (
                    <SyncLogRow key={entry.id} entry={entry} />
                  ))}
                </div>
              ) : (
                <p className="py-4 text-center text-sm text-muted-foreground">
                  No sync history yet.
                </p>
              )}

              <div className="mt-4 flex items-center gap-2 rounded-md bg-muted p-3 text-xs text-muted-foreground">
                <Clock className="size-3.5 shrink-0" />
                <span>
                  Total synced: {connection.itemsSynced.toLocaleString()}{" "}
                  items since{" "}
                  {new Date(connection.connectedAt).toLocaleDateString(
                    "en-US",
                    { month: "short", day: "numeric", year: "numeric" }
                  )}
                </span>
              </div>
            </TabsContent>

            <TabsContent value="danger" className="flex flex-col gap-4 pt-4">
              {connection.direction === "inbound" && (
                <div className="flex flex-col gap-2 rounded-md border p-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium">
                        {isPaused ? "Resume syncing" : "Pause syncing"}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {isPaused
                          ? "Resume automatic data syncing."
                          : "Stop syncing without disconnecting. Data already ingested is preserved."}
                      </p>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        onPause(connection.id)
                        onOpenChange(false)
                      }}
                    >
                      {isPaused ? (
                        <Play className="size-3.5" />
                      ) : (
                        <Pause className="size-3.5" />
                      )}
                      {isPaused ? "Resume" : "Pause"}
                    </Button>
                  </div>
                </div>
              )}

              <Separator />

              <div className="flex flex-col gap-2 rounded-md border border-red-200 p-3 dark:border-red-900">
                <p className="text-sm font-medium text-red-600 dark:text-red-400">
                  Disconnect Integration
                </p>
                <p className="text-xs text-muted-foreground">
                  Data already ingested will be preserved. Future syncs will
                  stop. You can reconnect at any time.
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  className="mt-1 w-fit text-red-600 hover:text-red-600 dark:text-red-400"
                  onClick={() => {
                    onDisconnect(connection.id)
                    onOpenChange(false)
                  }}
                >
                  <Unplug className="size-3.5" />
                  Disconnect {connection.name}
                </Button>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </SheetContent>
    </Sheet>
  )
}
