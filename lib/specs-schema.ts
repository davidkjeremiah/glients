import { z } from "zod"

export const specStatusEnum = z.enum(["draft", "final", "archived"])

export const userStorySchema = z.object({
  id: z.number(),
  text: z.string(),
})

export const acceptanceCriterionSchema = z.object({
  id: z.number(),
  text: z.string(),
  checked: z.boolean(),
})

export const openQuestionSchema = z.object({
  id: z.number(),
  text: z.string(),
  resolved: z.boolean(),
  resolution: z.string().optional(),
})

export const specVersionSchema = z.object({
  version: z.number(),
  createdAt: z.string(),
  note: z.string(),
})

export const specSchema = z.object({
  id: z.number(),
  title: z.string(),
  status: specStatusEnum,
  opportunityId: z.number().nullable(),
  opportunityTitle: z.string().nullable(),
  opportunityConfidence: z.number().nullable(),
  opportunitySourceCount: z.number().nullable(),
  version: z.number(),
  versions: z.array(specVersionSchema),
  createdAt: z.string(),
  updatedAt: z.string(),
  problemStatement: z.string(),
  proposedSolution: z.string(),
  userStories: z.array(userStorySchema),
  acceptanceCriteria: z.array(acceptanceCriterionSchema),
  dataModelChanges: z.string(),
  implementationNotes: z.string(),
  openQuestions: z.array(openQuestionSchema),
  generatedModel: z.string(),
})

export type Spec = z.infer<typeof specSchema>
export type SpecStatus = z.infer<typeof specStatusEnum>
export type UserStory = z.infer<typeof userStorySchema>
export type AcceptanceCriterion = z.infer<typeof acceptanceCriterionSchema>
export type OpenQuestion = z.infer<typeof openQuestionSchema>
export type SpecVersion = z.infer<typeof specVersionSchema>

export const SPEC_STATUSES: { value: SpecStatus; label: string }[] = [
  { value: "draft", label: "Draft" },
  { value: "final", label: "Final" },
  { value: "archived", label: "Archived" },
]

export const SPEC_FILTER_OPTIONS = [
  { value: "all", label: "All" },
  { value: "draft", label: "Drafts" },
  { value: "final", label: "Final" },
  { value: "archived", label: "Archived" },
]

export function statusBadgeClass(status: string) {
  switch (status) {
    case "draft":
      return "bg-blue-500/15 text-blue-600 dark:text-blue-400"
    case "final":
      return "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
    case "archived":
      return "bg-muted text-muted-foreground"
    default:
      return "bg-muted text-muted-foreground"
  }
}

export function formatRelativeDate(dateString: string) {
  const date = new Date(dateString)
  const now = new Date()
  const diffMs = now.getTime() - date.getTime()
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60))
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))

  if (diffHours < 1) return "just now"
  if (diffHours < 24) return `${diffHours}h ago`
  if (diffDays < 7) return `${diffDays}d ago`
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" })
}

export function buildSpecMarkdown(spec: Spec): string {
  let md = `# Feature Spec: ${spec.title}\n\n`

  md += `## Problem Statement\n${spec.problemStatement}\n\n`
  md += `## Proposed Solution\n${spec.proposedSolution}\n\n`

  md += `## User Stories\n`
  for (const story of spec.userStories) {
    md += `- ${story.text}\n`
  }
  md += "\n"

  md += `## Acceptance Criteria\n`
  for (const criterion of spec.acceptanceCriteria) {
    md += `- [${criterion.checked ? "x" : " "}] ${criterion.text}\n`
  }
  md += "\n"

  md += `## Data Model Changes\n${spec.dataModelChanges}\n\n`
  md += `## Implementation Notes\n${spec.implementationNotes}\n\n`

  md += `## Open Questions\n`
  for (const q of spec.openQuestions) {
    md += `- ${q.resolved ? "[Resolved]" : "[Open]"} ${q.text}\n`
    if (q.resolved && q.resolution) {
      md += `  - Resolution: ${q.resolution}\n`
    }
  }
  md += "\n"

  if (spec.opportunityTitle) {
    md += `---\n\n*Generated from Opportunity: ${spec.opportunityTitle} (${spec.opportunityConfidence}% confidence, ${spec.opportunitySourceCount} sources)*\n`
  }

  return md
}

export function buildCursorPrompt(spec: Spec): string {
  let prompt = `## Task: Implement "${spec.title}"\n\n`

  prompt += `### Problem\n${spec.problemStatement}\n\n`
  prompt += `### Solution\n${spec.proposedSolution}\n\n`

  if (spec.userStories.length > 0) {
    prompt += `### User Stories\n`
    for (const story of spec.userStories) {
      prompt += `- ${story.text}\n`
    }
    prompt += "\n"
  }

  if (spec.acceptanceCriteria.length > 0) {
    prompt += `### Acceptance Criteria\n`
    for (const c of spec.acceptanceCriteria) {
      prompt += `- [ ] ${c.text}\n`
    }
    prompt += "\n"
  }

  if (spec.dataModelChanges) {
    prompt += `### Data Model Changes\n${spec.dataModelChanges}\n\n`
  }

  if (spec.implementationNotes) {
    prompt += `### Implementation Notes\n${spec.implementationNotes}\n\n`
  }

  if (spec.openQuestions.filter((q) => !q.resolved).length > 0) {
    prompt += `### Open Questions (resolve before starting)\n`
    for (const q of spec.openQuestions.filter((q) => !q.resolved)) {
      prompt += `- ${q.text}\n`
    }
    prompt += "\n"
  }

  prompt += `---\nPlease implement this feature following the acceptance criteria above. Ask clarifying questions if any requirements are ambiguous.\n`

  return prompt
}

export function buildClaudeCodeTask(spec: Spec): string {
  let task = `Implement: ${spec.title}\n\n`

  task += `Problem: ${spec.problemStatement}\n\n`
  task += `Solution: ${spec.proposedSolution}\n\n`

  if (spec.userStories.length > 0) {
    task += `User Stories:\n`
    for (const story of spec.userStories) {
      task += `- ${story.text}\n`
    }
    task += "\n"
  }

  if (spec.acceptanceCriteria.length > 0) {
    task += `Acceptance Criteria:\n`
    for (const c of spec.acceptanceCriteria) {
      task += `- [ ] ${c.text}\n`
    }
    task += "\n"
  }

  if (spec.dataModelChanges) {
    task += `Data Model Changes:\n${spec.dataModelChanges}\n\n`
  }

  if (spec.implementationNotes) {
    task += `Implementation Notes:\n${spec.implementationNotes}\n\n`
  }

  const openQuestions = spec.openQuestions.filter((q) => !q.resolved)
  if (openQuestions.length > 0) {
    task += `Open Questions:\n`
    for (const q of openQuestions) {
      task += `- ${q.text}\n`
    }
    task += "\n"
  }

  const resolvedQuestions = spec.openQuestions.filter((q) => q.resolved && q.resolution)
  if (resolvedQuestions.length > 0) {
    task += `Resolved Decisions:\n`
    for (const q of resolvedQuestions) {
      task += `- ${q.text} → ${q.resolution}\n`
    }
    task += "\n"
  }

  task += `Implement this feature end-to-end. Follow the acceptance criteria as a checklist. Flag any ambiguities before proceeding.\n`

  return task
}

export function createBlankSpec(id: number): Spec {
  return {
    id,
    title: "Untitled Spec",
    status: "draft",
    opportunityId: null,
    opportunityTitle: null,
    opportunityConfidence: null,
    opportunitySourceCount: null,
    version: 1,
    versions: [
      { version: 1, createdAt: new Date().toISOString(), note: "Created manually" },
    ],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    problemStatement: "",
    proposedSolution: "",
    userStories: [],
    acceptanceCriteria: [],
    dataModelChanges: "",
    implementationNotes: "",
    openQuestions: [],
    generatedModel: "Manual",
  }
}

export const mockSpecs: Spec[] = [
  {
    id: 1,
    title: "Advanced Reporting & Custom Date Ranges",
    status: "draft",
    opportunityId: 2,
    opportunityTitle: "Advanced Reporting & Custom Date Ranges",
    opportunityConfidence: 85,
    opportunitySourceCount: 6,
    version: 2,
    versions: [
      {
        version: 1,
        createdAt: "2025-01-31T10:00:00Z",
        note: "Initial generation from Opportunity #2",
      },
      {
        version: 2,
        createdAt: "2025-02-05T14:30:00Z",
        note: "Regenerated with 2 new sources added",
      },
    ],
    createdAt: "2025-01-31T10:00:00Z",
    updatedAt: "2025-02-05T14:30:00Z",
    problemStatement:
      "Users across reviews, surveys, and analyst reports consistently flag reporting as a gap. The current options (7/30/90 day presets) are too rigid for teams that need quarterly, sprint-aligned, or custom reporting periods. 6 unique sources mention reporting limitations, and the Forrester report explicitly identified analytics depth as a competitive weakness. This directly impacts daily PM and team lead workflows.",
    proposedSolution:
      "A flexible reporting engine that replaces the current preset date ranges with a full custom date picker, adds cohort analysis and funnel tracking capabilities, and enables bulk data export. The solution will be phased: Phase 1 delivers custom date ranges and enhanced chart types, Phase 2 adds cohort analysis and funnel visualization, and Phase 3 introduces scheduled report delivery and saved report templates.",
    userStories: [
      {
        id: 1,
        text: "As a PM, I want to select custom date ranges for any report so I can analyze data aligned to my team's sprint cycles.",
      },
      {
        id: 2,
        text: "As a team lead, I want to create cohort analyses so I can understand how different user groups behave over time.",
      },
      {
        id: 3,
        text: "As an analyst, I want to build funnel reports so I can identify where users drop off in key workflows.",
      },
      {
        id: 4,
        text: "As a PM, I want to export complete datasets as CSV so I can perform offline analysis and create board-ready presentations.",
      },
      {
        id: 5,
        text: "As a team lead, I want to save report configurations as templates so I can rerun them without rebuilding filters each time.",
      },
    ],
    acceptanceCriteria: [
      { id: 1, text: "Custom date picker supports any start/end date combination", checked: false },
      { id: 2, text: "Preset shortcuts remain available (last 7d, 30d, 90d, this quarter, last quarter)", checked: false },
      { id: 3, text: "Reports update within 3 seconds of date range change", checked: false },
      { id: 4, text: "CSV export includes all visible data columns with proper formatting", checked: false },
      { id: 5, text: "Bulk export handles datasets up to 100k rows without timeout", checked: false },
      { id: 6, text: "Cohort analysis supports grouping by signup date, plan tier, and custom properties", checked: false },
      { id: 7, text: "Funnel reports support up to 10 steps with drop-off percentages at each stage", checked: false },
    ],
    dataModelChanges:
      "New tables:\n  → saved_reports: id, user_id, title, config (JSONB containing date range, filters, chart type, columns), created_at, updated_at\n  → report_schedules: id, saved_report_id, frequency (daily/weekly/monthly), recipients (JSONB array), next_run_at\n\nModified tables:\n  → analytics_events: add index on (user_id, event_type, created_at) for cohort queries\n  → user_properties: add column 'cohort_date' for custom cohort grouping\n\nNew indexes:\n  → analytics_events(created_at, event_type) for date-range filtered queries\n  → saved_reports(user_id, updated_at) for user's report list",
    implementationNotes:
      "→ Use existing charting library (Recharts) — extend with date range picker component from date-fns\n→ Cohort queries: precompute daily aggregates in a materialized view, refreshed hourly, to avoid expensive real-time queries\n→ Funnel analysis: implement as a sequence of filtered counts with configurable step events — consider using a window function approach in PostgreSQL\n→ CSV export: stream large datasets using server-sent events to avoid memory issues — show progress bar for exports > 10k rows\n→ Report templates: store as JSONB config objects that capture all filter/date/chart state — restore exactly when loaded",
    openQuestions: [
      {
        id: 1,
        text: "Should saved report templates be shareable across team members, or private to each user?",
        resolved: false,
      },
      {
        id: 2,
        text: "What is the maximum date range we should support? Some users may want multi-year reports.",
        resolved: true,
        resolution: "Support up to 2 years of historical data. Older data available via CSV export request.",
      },
      {
        id: 3,
        text: "Should cohort analysis be available on all plans, or gated to Pro and Enterprise?",
        resolved: false,
      },
      {
        id: 4,
        text: "How should we handle timezone differences when users in different timezones view the same report?",
        resolved: false,
      },
    ],
    generatedModel: "Claude Sonnet",
  },
  {
    id: 2,
    title: "Enterprise SSO & RBAC Implementation",
    status: "final",
    opportunityId: 5,
    opportunityTitle: "Enterprise SSO & Role-Based Access",
    opportunityConfidence: 93,
    opportunitySourceCount: 6,
    version: 1,
    versions: [
      {
        version: 1,
        createdAt: "2025-01-28T09:00:00Z",
        note: "Initial generation from Opportunity #5",
      },
    ],
    createdAt: "2025-01-28T09:00:00Z",
    updatedAt: "2025-02-04T11:15:00Z",
    problemStatement:
      "Enterprise customers have made SSO and role-based access control hard requirements for adoption. SAML-based SSO is non-negotiable for security teams, and the current all-admin access model is a blocker for organizations with more than 10 users. 6 sources confirm this, including direct enterprise sales calls where deals worth $150k+ ARR are blocked pending these features. The v3.2 SSO regression has amplified urgency — existing customers are experiencing login failures.",
    proposedSolution:
      "A complete enterprise authentication and authorization layer: SAML 2.0 SSO integration supporting major identity providers (Okta, Azure AD, OneLogin), a role-based access control system with predefined roles (Admin, Editor, Viewer, Custom) and granular permissions, and an admin dashboard for managing users, roles, and SSO configuration. The solution will also fix the v3.2 SSO regression as a priority hotfix.",
    userStories: [
      {
        id: 1,
        text: "As an IT administrator, I want to configure SAML-based SSO so my team can use our corporate identity provider to access the platform.",
      },
      {
        id: 2,
        text: "As an account admin, I want to assign roles to team members so I can control who can edit, view, or manage settings.",
      },
      {
        id: 3,
        text: "As a security officer, I want to enforce SSO-only login for my organization so we maintain compliance with our security policies.",
      },
      {
        id: 4,
        text: "As an admin, I want to see an audit log of role changes and access events so I can review security-relevant activity.",
      },
      {
        id: 5,
        text: "As a viewer, I want read-only access to dashboards and reports without the ability to modify data or settings.",
      },
    ],
    acceptanceCriteria: [
      { id: 1, text: "SAML 2.0 SSO works with Okta, Azure AD, and OneLogin", checked: true },
      { id: 2, text: "SSO configuration can be completed by an admin in under 15 minutes with documentation", checked: true },
      { id: 3, text: "Predefined roles: Admin (full access), Editor (create/edit content), Viewer (read-only)", checked: true },
      { id: 4, text: "Custom roles support granular permissions (per-feature toggles)", checked: false },
      { id: 5, text: "Admin dashboard shows all users, their roles, last login, and SSO status", checked: true },
      { id: 6, text: "Audit log captures role changes, login events, and permission modifications for 90 days", checked: false },
      { id: 7, text: "v3.2 SSO regression fixed — no 403 errors on SSO login", checked: true },
      { id: 8, text: "SCIM provisioning for automated user sync from identity provider", checked: false },
    ],
    dataModelChanges:
      "New tables:\n  → roles: id, name, description, permissions (JSONB), is_custom (boolean), created_at\n  → user_roles: user_id, role_id, assigned_by, assigned_at (composite key)\n  → sso_configurations: id, organization_id, provider (enum), metadata_url, certificate, entity_id, enabled (boolean)\n  → audit_logs: id, organization_id, user_id, action, resource_type, resource_id, metadata (JSONB), created_at\n\nModified tables:\n  → users: add columns 'organization_id', 'sso_only' (boolean), 'last_login_at'\n  → organizations: add columns 'sso_enabled' (boolean), 'sso_provider'\n\nNew indexes:\n  → audit_logs(organization_id, created_at) for admin dashboard queries\n  → user_roles(user_id) for permission checks on every request",
    implementationNotes:
      "→ Use passport-saml library for SAML 2.0 integration — well-maintained, supports all major IdPs\n→ Permission checks: implement as middleware that reads user roles from a Redis-cached lookup (avoid DB hit on every request)\n→ Role hierarchy: Admin > Editor > Viewer. Custom roles inherit from a base role and add/remove specific permissions\n→ Audit log: write-only append table with 90-day TTL. Use a background job for cleanup\n→ SSO hotfix (v3.2 regression): the 403 errors are caused by a race condition in the token refresh flow — fix by adding a retry with exponential backoff on the client side\n→ SCIM: implement as a Phase 2 enhancement — complex but high-value for enterprises with 100+ users",
    openQuestions: [
      {
        id: 1,
        text: "Should we support OIDC in addition to SAML, or is SAML sufficient for launch?",
        resolved: true,
        resolution: "SAML only for v1. OIDC will be added in Phase 2 based on customer demand.",
      },
      {
        id: 2,
        text: "How should we handle the transition for existing users who currently have admin access to everything?",
        resolved: true,
        resolution: "Auto-assign existing users the Admin role. Send email notification explaining the change with a 30-day grace period.",
      },
      {
        id: 3,
        text: "What is the maximum number of custom roles an organization should be able to create?",
        resolved: false,
      },
    ],
    generatedModel: "Claude Sonnet",
  },
  {
    id: 3,
    title: "Quick-Start Onboarding Redesign",
    status: "draft",
    opportunityId: null,
    opportunityTitle: null,
    opportunityConfidence: null,
    opportunitySourceCount: null,
    version: 1,
    versions: [
      {
        version: 1,
        createdAt: "2025-02-03T16:00:00Z",
        note: "Created manually",
      },
    ],
    createdAt: "2025-02-03T16:00:00Z",
    updatedAt: "2025-02-06T09:20:00Z",
    problemStatement:
      "New user activation rates have plateaued at 34%. The current onboarding flow dumps users into an empty dashboard with no guidance. Users who complete setup are 3x more likely to convert, but 66% never get there. This spec was created manually to explore a quick-win approach separate from the full Guided Onboarding Wizard opportunity.",
    proposedSolution:
      "A streamlined 3-step quick-start checklist that appears as a persistent card on the dashboard until completed. Step 1: Connect your first data source (with pre-built templates for CSV, Salesforce, and Intercom). Step 2: Run your first analysis. Step 3: Review your first insight. Each step has a clear CTA and visual progress indicator.",
    userStories: [
      {
        id: 1,
        text: "As a new user, I want to see a clear checklist of what to do first so I don't feel lost after signing up.",
      },
      {
        id: 2,
        text: "As a new user, I want to connect my data source with pre-built templates so I don't have to read documentation first.",
      },
      {
        id: 3,
        text: "As a new user, I want to see progress toward completing setup so I know how close I am to getting value.",
      },
    ],
    acceptanceCriteria: [
      { id: 1, text: "Quick-start checklist appears on first login and persists until all 3 steps complete", checked: false },
      { id: 2, text: "Each step has a single primary CTA button", checked: false },
      { id: 3, text: "Progress bar shows completion percentage", checked: false },
      { id: 4, text: "Users can dismiss the checklist with a 'Skip for now' option", checked: false },
      { id: 5, text: "Dismissal is reversible via Settings", checked: false },
    ],
    dataModelChanges:
      "Data model changes will depend on current schema. Review with engineering.\n\nLikely additions:\n  → user_onboarding: user_id, step_1_completed_at, step_2_completed_at, step_3_completed_at, dismissed_at",
    implementationNotes:
      "→ Implement as a client-side component that checks onboarding state on dashboard load\n→ Store progress in user preferences (existing table) to avoid a new migration\n→ Pre-built data source templates: create 3 JSON configs for CSV, Salesforce, Intercom that pre-fill the source connection form\n→ Consider using feature flag to A/B test quick-start vs. current empty dashboard",
    openQuestions: [
      {
        id: 1,
        text: "Should we track completion metrics separately from the existing analytics pipeline?",
        resolved: false,
      },
      {
        id: 2,
        text: "What happens if a user completes Step 2 before Step 1? Should steps be sequential or independent?",
        resolved: false,
      },
    ],
    generatedModel: "Manual",
  },
]
