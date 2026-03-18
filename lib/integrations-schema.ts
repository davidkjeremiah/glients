// ── Protocol ──
export type IntegrationProtocol = "mcp" | "zapier" | "api"

// ── Direction ──
export type IntegrationDirection = "inbound" | "outbound"

// ── Connection status ──
export type ConnectionStatus = "connected" | "error" | "syncing" | "paused"

// ── Inbound categories ──
export type InboundCategory =
  | "customer_conversations"
  | "surveys_feedback"
  | "support_tickets"
  | "documentation_notes"
  | "app_reviews"
  | "analytics"

// ── Outbound categories ──
export type OutboundCategory =
  | "coding_agents"
  | "repositories"
  | "project_management"
  | "documentation"
  | "communication"

// ── Catalog integration (available in marketplace) ──
export interface CatalogIntegration {
  id: string
  name: string
  description: string
  protocol: IntegrationProtocol
  direction: IntegrationDirection
  category: InboundCategory | OutboundCategory
  iconType: "lucide" | "tabler" | "letter"
  iconName: string
  iconColor: string
  mcpNote?: string
  mvpNote?: string
  comingSoon: boolean
  triggeredFrom?: string
}

// ── Active connection ──
export interface ActiveConnection {
  id: string
  integrationId: string
  name: string
  direction: IntegrationDirection
  protocol: IntegrationProtocol
  status: ConnectionStatus
  connectedAt: string
  lastSyncAt: string | null
  nextSyncAt: string | null
  syncFrequency: string
  itemsSynced: number
  errorMessage?: string
  scope: string[]
  iconType: "lucide" | "tabler" | "letter"
  iconName: string
  iconColor: string
}

// ── Sync log entry ──
export interface SyncLogEntry {
  id: string
  connectionId: string
  timestamp: string
  status: "success" | "partial" | "failed"
  itemsProcessed: number
  itemsFailed: number
  duration: string
  details?: string
}

// ── Configuration field ──
export interface ConfigField {
  id: string
  label: string
  type: "text" | "select" | "multiselect" | "toggle"
  value: string | string[] | boolean
  options?: { value: string; label: string }[]
  placeholder?: string
  helpText?: string
}

/* ──────────────────────── Constants ──────────────────────── */

export const PROTOCOLS: {
  value: IntegrationProtocol
  label: string
  color: string
  dotColor: string
}[] = [
  {
    value: "mcp",
    label: "MCP",
    color: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
    dotColor: "bg-emerald-500",
  },
  {
    value: "zapier",
    label: "Zapier",
    color: "bg-blue-500/15 text-blue-600 dark:text-blue-400",
    dotColor: "bg-blue-500",
  },
  {
    value: "api",
    label: "API",
    color: "bg-purple-500/15 text-purple-600 dark:text-purple-400",
    dotColor: "bg-purple-500",
  },
]

export const INBOUND_CATEGORIES: {
  value: InboundCategory
  label: string
}[] = [
  { value: "customer_conversations", label: "Customer Conversations" },
  { value: "surveys_feedback", label: "Surveys & Feedback" },
  { value: "support_tickets", label: "Support & Tickets" },
  { value: "documentation_notes", label: "Documentation & Notes" },
  { value: "app_reviews", label: "App Reviews" },
  { value: "analytics", label: "Analytics" },
]

export const OUTBOUND_CATEGORIES: {
  value: OutboundCategory
  label: string
}[] = [
  { value: "coding_agents", label: "Coding Agents" },
  { value: "repositories", label: "Repositories" },
  { value: "project_management", label: "Project Management" },
  { value: "documentation", label: "Documentation" },
  { value: "communication", label: "Communication" },
]

/* ──────────────────────── Badge helpers ──────────────────────── */

export function protocolBadgeClass(protocol: IntegrationProtocol): string {
  switch (protocol) {
    case "mcp":
      return "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
    case "zapier":
      return "bg-blue-500/15 text-blue-600 dark:text-blue-400"
    case "api":
      return "bg-purple-500/15 text-purple-600 dark:text-purple-400"
    default:
      return "bg-muted text-muted-foreground"
  }
}

export function connectionStatusBadgeClass(status: ConnectionStatus): string {
  switch (status) {
    case "connected":
      return "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
    case "syncing":
      return "bg-blue-500/15 text-blue-600 dark:text-blue-400"
    case "error":
      return "bg-red-500/15 text-red-600 dark:text-red-400"
    case "paused":
      return "bg-amber-500/15 text-amber-600 dark:text-amber-400"
    default:
      return "bg-muted text-muted-foreground"
  }
}

export function connectionStatusDotClass(status: ConnectionStatus): string {
  switch (status) {
    case "connected":
      return "bg-emerald-500"
    case "syncing":
      return "bg-blue-500 animate-pulse"
    case "error":
      return "bg-red-500"
    case "paused":
      return "bg-amber-500"
    default:
      return "bg-muted-foreground"
  }
}

export function statusLabel(status: ConnectionStatus): string {
  switch (status) {
    case "connected":
      return "Connected"
    case "syncing":
      return "Syncing"
    case "error":
      return "Error"
    case "paused":
      return "Paused"
    default:
      return status
  }
}

/* ──────────────────────── Mock: Active Connections ──────────────────────── */

export const mockActiveConnections: ActiveConnection[] = [
  {
    id: "conn-1",
    integrationId: "slack",
    name: "Slack",
    direction: "inbound",
    protocol: "mcp",
    status: "connected",
    connectedAt: "2025-01-15T10:00:00Z",
    lastSyncAt: "2025-02-06T14:12:00Z",
    nextSyncAt: "2025-02-06T14:27:00Z",
    syncFrequency: "Every 15 min",
    itemsSynced: 1247,
    scope: ["#product-feedback", "#user-research", "#support"],
    iconType: "lucide",
    iconName: "Hash",
    iconColor: "bg-purple-500",
  },
  {
    id: "conn-2",
    integrationId: "intercom",
    name: "Intercom",
    direction: "inbound",
    protocol: "mcp",
    status: "error",
    connectedAt: "2025-01-20T14:00:00Z",
    lastSyncAt: "2025-02-03T22:15:00Z",
    nextSyncAt: null,
    syncFrequency: "Every 1 hour",
    itemsSynced: 834,
    errorMessage:
      "Authentication expired. Reconnect to resume syncing.",
    scope: ["All conversations", "Closed tickets"],
    iconType: "tabler",
    iconName: "IconMessageChatbot",
    iconColor: "bg-blue-500",
  },
  {
    id: "conn-3",
    integrationId: "claude-code",
    name: "Claude Code",
    direction: "outbound",
    protocol: "api",
    status: "connected",
    connectedAt: "2025-02-01T09:00:00Z",
    lastSyncAt: "2025-02-05T15:22:00Z",
    nextSyncAt: null,
    syncFrequency: "On push",
    itemsSynced: 3,
    scope: ["github.com/nyvix/dozeel", "Branch prefix: feature/"],
    iconType: "letter",
    iconName: "C",
    iconColor: "bg-orange-600",
  },
]

/* ──────────────────────── Mock: Inbound Integrations ──────────────────────── */

export const mockInboundIntegrations: CatalogIntegration[] = [
  // ── Customer Conversations ──
  {
    id: "slack",
    name: "Slack",
    description:
      "Monitor channels for product feedback, user complaints, feature requests",
    protocol: "mcp",
    direction: "inbound",
    category: "customer_conversations",
    iconType: "lucide",
    iconName: "Hash",
    iconColor: "bg-purple-500",
    mcpNote: "Real-time AI querying in Ask Glients",
    comingSoon: false,
  },
  {
    id: "intercom",
    name: "Intercom",
    description: "Customer conversations, support chats, inbox messages",
    protocol: "mcp",
    direction: "inbound",
    category: "customer_conversations",
    iconType: "tabler",
    iconName: "IconMessageChatbot",
    iconColor: "bg-blue-500",
    mcpNote: "Real-time AI querying in Ask Glients",
    comingSoon: false,
  },
  {
    id: "crisp",
    name: "Crisp",
    description: "Live chat transcripts and customer messages",
    protocol: "zapier",
    direction: "inbound",
    category: "customer_conversations",
    iconType: "letter",
    iconName: "C",
    iconColor: "bg-orange-500",
    comingSoon: true,
  },
  {
    id: "hubspot-chat",
    name: "HubSpot Chat",
    description: "Sales and support conversation logs",
    protocol: "zapier",
    direction: "inbound",
    category: "customer_conversations",
    iconType: "letter",
    iconName: "H",
    iconColor: "bg-orange-600",
    comingSoon: true,
  },

  // ── Surveys & Feedback ──
  {
    id: "typeform",
    name: "Typeform",
    description: "Survey responses, NPS data, feedback forms",
    protocol: "zapier",
    direction: "inbound",
    category: "surveys_feedback",
    iconType: "letter",
    iconName: "T",
    iconColor: "bg-indigo-500",
    comingSoon: false,
  },
  {
    id: "google-forms",
    name: "Google Forms",
    description: "Form responses synced on submission",
    protocol: "zapier",
    direction: "inbound",
    category: "surveys_feedback",
    iconType: "lucide",
    iconName: "FileSpreadsheet",
    iconColor: "bg-green-600",
    comingSoon: true,
  },
  {
    id: "surveymonkey",
    name: "SurveyMonkey",
    description: "Survey exports and response data",
    protocol: "zapier",
    direction: "inbound",
    category: "surveys_feedback",
    iconType: "letter",
    iconName: "S",
    iconColor: "bg-emerald-600",
    comingSoon: true,
  },
  {
    id: "canny",
    name: "Canny",
    description: "Feature request boards and votes",
    protocol: "api",
    direction: "inbound",
    category: "surveys_feedback",
    iconType: "letter",
    iconName: "C",
    iconColor: "bg-blue-500",
    comingSoon: true,
  },
  {
    id: "productboard",
    name: "ProductBoard",
    description: "Customer feedback and feature prioritization",
    protocol: "api",
    direction: "inbound",
    category: "surveys_feedback",
    iconType: "letter",
    iconName: "P",
    iconColor: "bg-indigo-600",
    comingSoon: true,
  },

  // ── Support & Tickets ──
  {
    id: "zendesk",
    name: "Zendesk",
    description: "Support tickets, CSAT data, customer complaints",
    protocol: "zapier",
    direction: "inbound",
    category: "support_tickets",
    iconType: "tabler",
    iconName: "IconHeadset",
    iconColor: "bg-emerald-600",
    comingSoon: false,
  },
  {
    id: "freshdesk",
    name: "Freshdesk",
    description: "Support tickets and resolution data",
    protocol: "zapier",
    direction: "inbound",
    category: "support_tickets",
    iconType: "letter",
    iconName: "F",
    iconColor: "bg-green-500",
    comingSoon: true,
  },
  {
    id: "helpscout",
    name: "Help Scout",
    description: "Customer email conversations",
    protocol: "zapier",
    direction: "inbound",
    category: "support_tickets",
    iconType: "letter",
    iconName: "H",
    iconColor: "bg-blue-600",
    comingSoon: true,
  },

  // ── Documentation & Notes ──
  {
    id: "notion",
    name: "Notion",
    description: "Sync research pages, meeting notes, wiki docs",
    protocol: "mcp",
    direction: "inbound",
    category: "documentation_notes",
    iconType: "lucide",
    iconName: "NotebookText",
    iconColor: "bg-zinc-800",
    mcpNote: "Real-time AI querying in Ask Glients",
    comingSoon: false,
  },
  {
    id: "google-drive",
    name: "Google Drive",
    description:
      "Interview recordings, shared docs, research folders",
    protocol: "mcp",
    direction: "inbound",
    category: "documentation_notes",
    iconType: "lucide",
    iconName: "HardDrive",
    iconColor: "bg-yellow-500",
    mcpNote: "Real-time AI querying in Ask Glients",
    comingSoon: false,
  },
  {
    id: "confluence-in",
    name: "Confluence",
    description: "Team wiki pages and documentation",
    protocol: "api",
    direction: "inbound",
    category: "documentation_notes",
    iconType: "letter",
    iconName: "C",
    iconColor: "bg-blue-700",
    comingSoon: true,
  },
  {
    id: "dropbox",
    name: "Dropbox",
    description: "Shared files and folders",
    protocol: "api",
    direction: "inbound",
    category: "documentation_notes",
    iconType: "letter",
    iconName: "D",
    iconColor: "bg-blue-500",
    comingSoon: true,
  },

  // ── App Reviews ──
  {
    id: "app-store-connect",
    name: "App Store Connect",
    description: "iOS app reviews and ratings",
    protocol: "api",
    direction: "inbound",
    category: "app_reviews",
    iconType: "letter",
    iconName: "A",
    iconColor: "bg-sky-500",
    comingSoon: true,
  },
  {
    id: "google-play",
    name: "Google Play Console",
    description: "Android app reviews and ratings",
    protocol: "api",
    direction: "inbound",
    category: "app_reviews",
    iconType: "letter",
    iconName: "G",
    iconColor: "bg-green-600",
    comingSoon: true,
  },

  // ── Analytics ──
  {
    id: "amplitude",
    name: "Amplitude",
    description: "Product usage data, funnels, retention metrics",
    protocol: "api",
    direction: "inbound",
    category: "analytics",
    iconType: "letter",
    iconName: "A",
    iconColor: "bg-blue-600",
    comingSoon: true,
  },
  {
    id: "mixpanel",
    name: "Mixpanel",
    description: "User behavior analytics and event data",
    protocol: "api",
    direction: "inbound",
    category: "analytics",
    iconType: "letter",
    iconName: "M",
    iconColor: "bg-purple-600",
    comingSoon: true,
  },
  {
    id: "hotjar",
    name: "Hotjar",
    description: "Session recordings context and heatmap data",
    protocol: "api",
    direction: "inbound",
    category: "analytics",
    iconType: "letter",
    iconName: "H",
    iconColor: "bg-red-500",
    comingSoon: true,
  },
  {
    id: "posthog",
    name: "PostHog",
    description: "Product analytics and session replays",
    protocol: "api",
    direction: "inbound",
    category: "analytics",
    iconType: "letter",
    iconName: "P",
    iconColor: "bg-yellow-500",
    comingSoon: true,
  },
]

/* ──────────────────────── Mock: Outbound Integrations ──────────────────────── */

export const mockOutboundIntegrations: CatalogIntegration[] = [
  // ── Coding Agents ──
  {
    id: "cursor",
    name: "Cursor",
    description:
      "Push specs as implementation prompts into Cursor projects",
    protocol: "api",
    direction: "outbound",
    category: "coding_agents",
    iconType: "letter",
    iconName: "C",
    iconColor: "bg-zinc-800",
    triggeredFrom: "Specs page",
    mvpNote: "Available now: Copy as Cursor prompt from the Specs page",
    comingSoon: true,
  },
  {
    id: "claude-code",
    name: "Claude Code",
    description:
      "Send specs as tasks for automated implementation",
    protocol: "api",
    direction: "outbound",
    category: "coding_agents",
    iconType: "letter",
    iconName: "C",
    iconColor: "bg-orange-600",
    triggeredFrom: "Specs page",
    mvpNote: "Available now: Copy as Claude Code prompt from the Specs page",
    comingSoon: true,
  },

  // ── Repositories ──
  {
    id: "github",
    name: "GitHub",
    description: "Create issues, PRs, or drop spec files into repos",
    protocol: "api",
    direction: "outbound",
    category: "repositories",
    iconType: "lucide",
    iconName: "Github",
    iconColor: "bg-zinc-800",
    triggeredFrom: "Specs, Opportunities",
    comingSoon: true,
  },
  {
    id: "gitlab",
    name: "GitLab",
    description: "Create issues from specs",
    protocol: "api",
    direction: "outbound",
    category: "repositories",
    iconType: "letter",
    iconName: "G",
    iconColor: "bg-orange-600",
    triggeredFrom: "Specs",
    comingSoon: true,
  },

  // ── Project Management ──
  {
    id: "linear",
    name: "Linear",
    description:
      "Create issues from specs, user stories as sub-issues",
    protocol: "api",
    direction: "outbound",
    category: "project_management",
    iconType: "letter",
    iconName: "L",
    iconColor: "bg-violet-600",
    triggeredFrom: "Opportunities, Specs",
    comingSoon: true,
  },
  {
    id: "jira",
    name: "Jira",
    description:
      "Create tickets with spec content and acceptance criteria",
    protocol: "api",
    direction: "outbound",
    category: "project_management",
    iconType: "letter",
    iconName: "J",
    iconColor: "bg-blue-600",
    triggeredFrom: "Opportunities, Specs",
    comingSoon: true,
  },
  {
    id: "asana",
    name: "Asana",
    description: "Create tasks from specs",
    protocol: "api",
    direction: "outbound",
    category: "project_management",
    iconType: "letter",
    iconName: "A",
    iconColor: "bg-rose-500",
    triggeredFrom: "Specs",
    comingSoon: true,
  },
  {
    id: "shortcut",
    name: "Shortcut",
    description: "Create stories from specs",
    protocol: "api",
    direction: "outbound",
    category: "project_management",
    iconType: "letter",
    iconName: "S",
    iconColor: "bg-violet-500",
    triggeredFrom: "Specs",
    comingSoon: true,
  },

  // ── Documentation ──
  {
    id: "notion-out",
    name: "Notion",
    description:
      "Push specs as formatted pages to a configured database",
    protocol: "api",
    direction: "outbound",
    category: "documentation",
    iconType: "lucide",
    iconName: "NotebookText",
    iconColor: "bg-zinc-800",
    triggeredFrom: "Specs, Opportunities",
    comingSoon: true,
  },
  {
    id: "confluence-out",
    name: "Confluence",
    description: "Create spec pages in team wiki",
    protocol: "api",
    direction: "outbound",
    category: "documentation",
    iconType: "letter",
    iconName: "C",
    iconColor: "bg-blue-700",
    triggeredFrom: "Specs",
    comingSoon: true,
  },

  // ── Communication ──
  {
    id: "slack-out",
    name: "Slack",
    description:
      "Post spec summaries or opportunity alerts to a channel",
    protocol: "api",
    direction: "outbound",
    category: "communication",
    iconType: "lucide",
    iconName: "Hash",
    iconColor: "bg-purple-500",
    triggeredFrom: "Insights, Opportunities",
    comingSoon: true,
  },
  {
    id: "email",
    name: "Email",
    description: "Send spec as formatted email to stakeholders",
    protocol: "api",
    direction: "outbound",
    category: "communication",
    iconType: "lucide",
    iconName: "Mail",
    iconColor: "bg-gray-600",
    triggeredFrom: "Specs",
    comingSoon: true,
  },
]

/* ──────────────────────── Mock: Sync Logs ──────────────────────── */

export const mockSyncLogs: Record<string, SyncLogEntry[]> = {
  "conn-1": [
    { id: "log-1-1", connectionId: "conn-1", timestamp: "2025-02-06T14:12:00Z", status: "success", itemsProcessed: 12, itemsFailed: 0, duration: "8s" },
    { id: "log-1-2", connectionId: "conn-1", timestamp: "2025-02-06T13:57:00Z", status: "success", itemsProcessed: 5, itemsFailed: 0, duration: "4s" },
    { id: "log-1-3", connectionId: "conn-1", timestamp: "2025-02-06T13:42:00Z", status: "partial", itemsProcessed: 18, itemsFailed: 2, duration: "14s", details: "2 messages skipped: empty content" },
    { id: "log-1-4", connectionId: "conn-1", timestamp: "2025-02-06T13:27:00Z", status: "success", itemsProcessed: 3, itemsFailed: 0, duration: "3s" },
    { id: "log-1-5", connectionId: "conn-1", timestamp: "2025-02-06T13:12:00Z", status: "success", itemsProcessed: 0, itemsFailed: 0, duration: "1s", details: "No new messages" },
    { id: "log-1-6", connectionId: "conn-1", timestamp: "2025-02-06T12:57:00Z", status: "success", itemsProcessed: 8, itemsFailed: 0, duration: "6s" },
  ],
  "conn-2": [
    { id: "log-2-1", connectionId: "conn-2", timestamp: "2025-02-03T22:15:00Z", status: "failed", itemsProcessed: 0, itemsFailed: 0, duration: "2s", details: "Authentication token expired (401). Reconnect required." },
    { id: "log-2-2", connectionId: "conn-2", timestamp: "2025-02-03T21:15:00Z", status: "success", itemsProcessed: 34, itemsFailed: 0, duration: "22s" },
    { id: "log-2-3", connectionId: "conn-2", timestamp: "2025-02-03T20:15:00Z", status: "success", itemsProcessed: 12, itemsFailed: 0, duration: "9s" },
    { id: "log-2-4", connectionId: "conn-2", timestamp: "2025-02-03T19:15:00Z", status: "success", itemsProcessed: 7, itemsFailed: 0, duration: "5s" },
  ],
  "conn-3": [
    { id: "log-3-1", connectionId: "conn-3", timestamp: "2025-02-05T15:22:00Z", status: "success", itemsProcessed: 1, itemsFailed: 0, duration: "3s", details: "Pushed spec: \"Enterprise SSO & RBAC Implementation\"" },
    { id: "log-3-2", connectionId: "conn-3", timestamp: "2025-02-02T11:05:00Z", status: "success", itemsProcessed: 1, itemsFailed: 0, duration: "4s", details: "Pushed spec: \"Guided Onboarding Wizard\"" },
    { id: "log-3-3", connectionId: "conn-3", timestamp: "2025-01-28T09:30:00Z", status: "success", itemsProcessed: 1, itemsFailed: 0, duration: "2s", details: "Pushed spec: \"CSV Import Error Handling\"" },
  ],
}

/* ──────────────────────── Mock: Config Fields ──────────────────────── */

export const mockConfigFields: Record<string, ConfigField[]> = {
  slack: [
    {
      id: "channels",
      label: "Channels to monitor",
      type: "multiselect",
      value: ["#product-feedback", "#user-research", "#support"],
      options: [
        { value: "#product-feedback", label: "#product-feedback" },
        { value: "#user-research", label: "#user-research" },
        { value: "#support", label: "#support" },
        { value: "#general", label: "#general" },
        { value: "#engineering", label: "#engineering" },
      ],
    },
    {
      id: "frequency",
      label: "Sync frequency",
      type: "select",
      value: "15min",
      options: [
        { value: "realtime", label: "Real-time" },
        { value: "5min", label: "Every 5 minutes" },
        { value: "15min", label: "Every 15 minutes" },
        { value: "1hour", label: "Every hour" },
        { value: "daily", label: "Daily" },
      ],
    },
    {
      id: "exclude_bots",
      label: "Exclude bot messages",
      type: "toggle",
      value: true,
    },
    {
      id: "historical",
      label: "Historical import",
      type: "select",
      value: "30days",
      options: [
        { value: "7days", label: "Last 7 days" },
        { value: "30days", label: "Last 30 days" },
        { value: "90days", label: "Last 90 days" },
        { value: "all", label: "All time" },
      ],
    },
  ],
  intercom: [
    {
      id: "inboxes",
      label: "Inboxes to sync",
      type: "multiselect",
      value: ["All conversations", "Closed tickets"],
      options: [
        { value: "All conversations", label: "All conversations" },
        { value: "Closed tickets", label: "Closed tickets" },
        { value: "Open tickets", label: "Open tickets" },
        { value: "Unassigned", label: "Unassigned" },
      ],
    },
    {
      id: "frequency",
      label: "Sync frequency",
      type: "select",
      value: "1hour",
      options: [
        { value: "15min", label: "Every 15 minutes" },
        { value: "1hour", label: "Every hour" },
        { value: "daily", label: "Daily" },
      ],
    },
    {
      id: "include_internal",
      label: "Include internal notes",
      type: "toggle",
      value: false,
    },
  ],
  "claude-code": [
    {
      id: "repo",
      label: "Repository",
      type: "text",
      value: "github.com/nyvix/dozeel",
      placeholder: "github.com/org/repo",
    },
    {
      id: "branch_prefix",
      label: "Branch prefix",
      type: "text",
      value: "feature/",
      placeholder: "feature/",
    },
    {
      id: "auto_pr",
      label: "Open PR when implementation complete",
      type: "toggle",
      value: true,
    },
    {
      id: "spec_path",
      label: "Spec output path",
      type: "text",
      value: "docs/specs/",
      placeholder: "docs/specs/",
    },
  ],
}

/* ──────────────────────── Mock: Most Requested ──────────────────────── */

export const mostRequestedIntegrations = [
  { name: "Salesforce", votes: 42 },
  { name: "HubSpot CRM", votes: 38 },
  { name: "Gong", votes: 27 },
  { name: "Pendo", votes: 24 },
  { name: "Dovetail", votes: 19 },
]
