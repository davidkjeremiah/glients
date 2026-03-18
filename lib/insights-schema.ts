import { z } from "zod"

export const insightCategoryEnum = z.enum([
  "pain_point",
  "feature_request",
  "praise",
  "question",
  "churn_signal",
])

export const insightSentimentEnum = z.enum(["positive", "neutral", "negative"])

export const insightStatusEnum = z.enum(["new", "reviewed", "archived"])

export const insightSourceSchema = z.object({
  id: z.number(),
  name: z.string(),
  type: z.string(),
})

export const insightSchema = z.object({
  id: z.number(),
  title: z.string(),
  quote: z.string(),
  category: insightCategoryEnum,
  sentiment: insightSentimentEnum,
  confidence: z.number().min(0).max(100),
  source: insightSourceSchema,
  tags: z.array(z.string()),
  createdAt: z.string(),
  opportunityId: z.number().nullable(),
  status: insightStatusEnum,
})

export type Insight = z.infer<typeof insightSchema>
export type InsightCategory = z.infer<typeof insightCategoryEnum>
export type InsightSentiment = z.infer<typeof insightSentimentEnum>
export type InsightStatus = z.infer<typeof insightStatusEnum>

export const INSIGHT_CATEGORIES: {
  value: InsightCategory
  label: string
}[] = [
  { value: "pain_point", label: "Pain Point" },
  { value: "feature_request", label: "Feature Request" },
  { value: "praise", label: "Praise" },
  { value: "question", label: "Question" },
  { value: "churn_signal", label: "Churn Signal" },
]

export const INSIGHT_SENTIMENTS: {
  value: InsightSentiment
  label: string
}[] = [
  { value: "positive", label: "Positive" },
  { value: "neutral", label: "Neutral" },
  { value: "negative", label: "Negative" },
]

export const INSIGHT_STATUSES: {
  value: InsightStatus
  label: string
}[] = [
  { value: "new", label: "New" },
  { value: "reviewed", label: "Reviewed" },
  { value: "archived", label: "Archived" },
]

export function categoryBadgeClass(category: string) {
  switch (category) {
    case "pain_point":
      return "bg-red-500/15 text-red-600 dark:text-red-400"
    case "feature_request":
      return "bg-blue-500/15 text-blue-600 dark:text-blue-400"
    case "praise":
      return "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
    case "question":
      return "bg-amber-500/15 text-amber-600 dark:text-amber-400"
    case "churn_signal":
      return "bg-purple-500/15 text-purple-600 dark:text-purple-400"
    default:
      return "bg-muted text-muted-foreground"
  }
}

export function sentimentBadgeClass(sentiment: string) {
  switch (sentiment) {
    case "positive":
      return "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
    case "negative":
      return "bg-red-500/15 text-red-600 dark:text-red-400"
    default:
      return "bg-muted text-muted-foreground"
  }
}

export function confidenceBadgeClass(confidence: number) {
  if (confidence >= 80)
    return "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
  if (confidence >= 60)
    return "bg-blue-500/15 text-blue-600 dark:text-blue-400"
  return "bg-purple-500/15 text-purple-600 dark:text-purple-400"
}

export function categoryLabel(category: string) {
  return (
    INSIGHT_CATEGORIES.find((c) => c.value === category)?.label ?? category
  )
}

export function sentimentLabel(sentiment: string) {
  return (
    INSIGHT_SENTIMENTS.find((s) => s.value === sentiment)?.label ?? sentiment
  )
}

export function statusLabel(status: string) {
  return INSIGHT_STATUSES.find((s) => s.value === status)?.label ?? status
}

export const mockInsights: Insight[] = [
  {
    id: 1,
    title: "Onboarding drop-off at step 3",
    quote:
      "I got confused at step 3 and didn't know where to go next. The progress bar disappeared and I thought it was done.",
    category: "pain_point",
    sentiment: "negative",
    confidence: 92,
    source: { id: 1, name: "Q4 Customer Interviews Batch", type: "interviews" },
    tags: ["onboarding", "ux", "drop-off"],
    createdAt: "2025-01-28",
    opportunityId: 1,
    status: "reviewed",
  },
  {
    id: 2,
    title: "Guided setup wizard request",
    quote:
      "It would be great if there was a step-by-step wizard that walks me through the initial configuration.",
    category: "feature_request",
    sentiment: "neutral",
    confidence: 87,
    source: { id: 1, name: "Q4 Customer Interviews Batch", type: "interviews" },
    tags: ["onboarding", "wizard", "setup"],
    createdAt: "2025-01-28",
    opportunityId: 1,
    status: "new",
  },
  {
    id: 3,
    title: "Dashboard layout praised",
    quote:
      "The dashboard is really clean and intuitive. I can find everything I need within seconds.",
    category: "praise",
    sentiment: "positive",
    confidence: 78,
    source: { id: 1, name: "Q4 Customer Interviews Batch", type: "interviews" },
    tags: ["dashboard", "ux", "navigation"],
    createdAt: "2025-01-27",
    opportunityId: null,
    status: "reviewed",
  },
  {
    id: 4,
    title: "CSV import fails silently",
    quote:
      "When I try to import a CSV with special characters, it just shows a spinner forever and never gives me an error message.",
    category: "pain_point",
    sentiment: "negative",
    confidence: 85,
    source: { id: 1, name: "Q4 Customer Interviews Batch", type: "interviews" },
    tags: ["import", "csv", "error-handling"],
    createdAt: "2025-01-27",
    opportunityId: 3,
    status: "reviewed",
  },
  {
    id: 5,
    title: "Integration setup is best-in-class",
    quote:
      "Connecting to our existing tools was incredibly smooth. The OAuth flow just worked on the first try.",
    category: "praise",
    sentiment: "positive",
    confidence: 94,
    source: { id: 2, name: "G2 Reviews - January 2025", type: "notes" },
    tags: ["integrations", "oauth", "setup"],
    createdAt: "2025-01-25",
    opportunityId: null,
    status: "new",
  },
  {
    id: 6,
    title: "Custom date range reporting needed",
    quote:
      "I need to generate reports for specific date ranges but the only options are last 7 days, 30 days, or 90 days.",
    category: "feature_request",
    sentiment: "neutral",
    confidence: 81,
    source: { id: 2, name: "G2 Reviews - January 2025", type: "notes" },
    tags: ["reporting", "date-range", "analytics"],
    createdAt: "2025-01-25",
    opportunityId: 2,
    status: "reviewed",
  },
  {
    id: 7,
    title: "Mobile app lacks feature parity",
    quote:
      "I can't do half the things on mobile that I can on desktop. It feels like an afterthought.",
    category: "pain_point",
    sentiment: "negative",
    confidence: 76,
    source: { id: 2, name: "G2 Reviews - January 2025", type: "notes" },
    tags: ["mobile", "feature-parity", "ux"],
    createdAt: "2025-01-24",
    opportunityId: null,
    status: "new",
  },
  {
    id: 8,
    title: "Pricing too high for small teams",
    quote:
      "We're a 5-person startup and the per-seat pricing makes this tool unaffordable for us.",
    category: "churn_signal",
    sentiment: "negative",
    confidence: 88,
    source: { id: 3, name: "NPS Survey - Wave 14", type: "surveys" },
    tags: ["pricing", "small-teams", "churn"],
    createdAt: "2025-01-22",
    opportunityId: null,
    status: "new",
  },
  {
    id: 9,
    title: "Free tier or extended trial requested",
    quote:
      "A free tier with basic features would let us evaluate properly before committing to a paid plan.",
    category: "feature_request",
    sentiment: "neutral",
    confidence: 82,
    source: { id: 3, name: "NPS Survey - Wave 14", type: "surveys" },
    tags: ["pricing", "free-tier", "trial"],
    createdAt: "2025-01-22",
    opportunityId: null,
    status: "new",
  },
  {
    id: 10,
    title: "Excellent support response time",
    quote:
      "Every time I've reached out to support, I get a helpful response within an hour. That's rare.",
    category: "praise",
    sentiment: "positive",
    confidence: 91,
    source: { id: 3, name: "NPS Survey - Wave 14", type: "surveys" },
    tags: ["support", "response-time"],
    createdAt: "2025-01-21",
    opportunityId: null,
    status: "reviewed",
  },
  {
    id: 11,
    title: "Mobile experience needs improvement",
    quote:
      "The mobile web version is slow to load and some buttons are too small to tap accurately.",
    category: "pain_point",
    sentiment: "negative",
    confidence: 79,
    source: { id: 3, name: "NPS Survey - Wave 14", type: "surveys" },
    tags: ["mobile", "performance", "ux"],
    createdAt: "2025-01-21",
    opportunityId: null,
    status: "new",
  },
  {
    id: 12,
    title: "API access on all plans",
    quote:
      "Why is API access locked behind the enterprise plan? Even basic read-only API access would help us.",
    category: "feature_request",
    sentiment: "negative",
    confidence: 74,
    source: { id: 3, name: "NPS Survey - Wave 14", type: "surveys" },
    tags: ["api", "pricing", "developer"],
    createdAt: "2025-01-20",
    opportunityId: null,
    status: "new",
  },
  {
    id: 13,
    title: "SSO integration via SAML required",
    quote:
      "SAML-based SSO is a hard requirement for our security team. We cannot proceed without it.",
    category: "feature_request",
    sentiment: "neutral",
    confidence: 96,
    source: {
      id: 7,
      name: "Sales Call Recordings - Enterprise",
      type: "interviews",
    },
    tags: ["sso", "saml", "security", "enterprise"],
    createdAt: "2025-01-15",
    opportunityId: 5,
    status: "reviewed",
  },
  {
    id: 14,
    title: "Role-based access controls needed",
    quote:
      "We need to restrict what different team members can see and do. Right now everyone has admin access.",
    category: "feature_request",
    sentiment: "neutral",
    confidence: 89,
    source: {
      id: 7,
      name: "Sales Call Recordings - Enterprise",
      type: "interviews",
    },
    tags: ["rbac", "permissions", "security"],
    createdAt: "2025-01-15",
    opportunityId: 5,
    status: "new",
  },
  {
    id: 15,
    title: "Integration marketplace saves dev time",
    quote:
      "The pre-built integrations in the marketplace saved us weeks of development work.",
    category: "praise",
    sentiment: "positive",
    confidence: 84,
    source: {
      id: 7,
      name: "Sales Call Recordings - Enterprise",
      type: "interviews",
    },
    tags: ["integrations", "marketplace", "developer"],
    createdAt: "2025-01-14",
    opportunityId: null,
    status: "new",
  },
  {
    id: 16,
    title: "SSO login failures after v3.2",
    quote:
      "Since the update, our team keeps getting 403 errors when trying to log in via SSO.",
    category: "pain_point",
    sentiment: "negative",
    confidence: 90,
    source: { id: 4, name: "Zendesk Tickets - Week 4", type: "support" },
    tags: ["sso", "authentication", "bug", "v3.2"],
    createdAt: "2025-01-20",
    opportunityId: null,
    status: "reviewed",
  },
  {
    id: 17,
    title: "Setup complexity for new users",
    quote:
      "The initial setup required reading through 3 different docs pages. A single getting-started guide would help.",
    category: "pain_point",
    sentiment: "negative",
    confidence: 83,
    source: {
      id: 9,
      name: "Onboarding Feedback Survey",
      type: "surveys",
    },
    tags: ["onboarding", "documentation", "setup"],
    createdAt: "2025-01-12",
    opportunityId: 1,
    status: "reviewed",
  },
  {
    id: 18,
    title: "Documentation gaps for data import",
    quote:
      "I couldn't find any documentation on how to import data from Salesforce. Had to figure it out by trial and error.",
    category: "question",
    sentiment: "negative",
    confidence: 77,
    source: {
      id: 9,
      name: "Onboarding Feedback Survey",
      type: "surveys",
    },
    tags: ["documentation", "import", "salesforce"],
    createdAt: "2025-01-11",
    opportunityId: null,
    status: "new",
  },
  {
    id: 19,
    title: "Slow initial data import",
    quote:
      "Importing our existing data took over 2 hours. For a tool that promises quick setup, that's way too long.",
    category: "pain_point",
    sentiment: "negative",
    confidence: 80,
    source: {
      id: 9,
      name: "Onboarding Feedback Survey",
      type: "surveys",
    },
    tags: ["import", "performance", "onboarding"],
    createdAt: "2025-01-11",
    opportunityId: null,
    status: "new",
  },
  {
    id: 20,
    title: "Billing FAQ keeps coming up",
    quote:
      "About 30% of our chats are about billing questions. A better self-service billing page would reduce ticket volume.",
    category: "question",
    sentiment: "neutral",
    confidence: 72,
    source: {
      id: 10,
      name: "Intercom Chat Logs - Premium",
      type: "support",
    },
    tags: ["billing", "self-service", "support-volume"],
    createdAt: "2025-01-10",
    opportunityId: null,
    status: "new",
  },
  {
    id: 21,
    title: "Webhook configuration confusion",
    quote:
      "The webhook setup page doesn't explain what each event type does. I had to test them all manually.",
    category: "question",
    sentiment: "negative",
    confidence: 68,
    source: {
      id: 10,
      name: "Intercom Chat Logs - Premium",
      type: "support",
    },
    tags: ["webhooks", "documentation", "developer"],
    createdAt: "2025-01-09",
    opportunityId: null,
    status: "new",
  },
  {
    id: 22,
    title: "Developer experience is top-notch",
    quote:
      "The API documentation is clear, the SDK is well-maintained, and the developer portal has everything we need.",
    category: "praise",
    sentiment: "positive",
    confidence: 86,
    source: { id: 11, name: "User Onboarding Guide", type: "product_docs" },
    tags: ["developer", "api", "documentation"],
    createdAt: "2024-12-15",
    opportunityId: null,
    status: "reviewed",
  },
  {
    id: 23,
    title: "Analytics depth gap vs competitors",
    quote:
      "Compared to competitors, the analytics features are surface-level. We need cohort analysis and funnel tracking.",
    category: "feature_request",
    sentiment: "negative",
    confidence: 85,
    source: { id: 12, name: "Forrester Report Excerpts", type: "product_docs" },
    tags: ["analytics", "competitive", "cohort"],
    createdAt: "2025-01-08",
    opportunityId: 2,
    status: "reviewed",
  },
  {
    id: 24,
    title: "Considering alternatives due to cost",
    quote:
      "We're evaluating cheaper alternatives. Unless there's a pricing adjustment, we'll likely switch at renewal.",
    category: "churn_signal",
    sentiment: "negative",
    confidence: 93,
    source: { id: 3, name: "NPS Survey - Wave 14", type: "surveys" },
    tags: ["churn", "pricing", "competitive"],
    createdAt: "2025-01-22",
    opportunityId: null,
    status: "new",
  },
  {
    id: 25,
    title: "Missing bulk export functionality",
    quote:
      "I need to export all our data to CSV for quarterly reporting but can only export one page at a time.",
    category: "feature_request",
    sentiment: "neutral",
    confidence: 75,
    source: { id: 4, name: "Zendesk Tickets - Week 4", type: "support" },
    tags: ["export", "csv", "reporting"],
    createdAt: "2025-01-19",
    opportunityId: null,
    status: "new",
  },
  {
    id: 26,
    title: "Team loves the collaboration features",
    quote:
      "The real-time collaboration is fantastic. Our team can work on the same document simultaneously without conflicts.",
    category: "praise",
    sentiment: "positive",
    confidence: 88,
    source: { id: 2, name: "G2 Reviews - January 2025", type: "notes" },
    tags: ["collaboration", "real-time", "teamwork"],
    createdAt: "2025-01-24",
    opportunityId: null,
    status: "new",
  },
  {
    id: 27,
    title: "API rate limits are too restrictive",
    quote:
      "We hit the API rate limit constantly during peak hours. The current 100 req/min is not enough for our use case.",
    category: "pain_point",
    sentiment: "negative",
    confidence: 82,
    source: {
      id: 10,
      name: "Intercom Chat Logs - Premium",
      type: "support",
    },
    tags: ["api", "rate-limiting", "performance"],
    createdAt: "2025-01-09",
    opportunityId: null,
    status: "new",
  },
  {
    id: 28,
    title: "Considering downgrade due to unused features",
    quote:
      "We're paying for Enterprise but only using about 30% of the features. A mid-tier plan would be ideal.",
    category: "churn_signal",
    sentiment: "neutral",
    confidence: 71,
    source: {
      id: 7,
      name: "Sales Call Recordings - Enterprise",
      type: "interviews",
    },
    tags: ["pricing", "churn", "plan-tier"],
    createdAt: "2025-01-14",
    opportunityId: null,
    status: "new",
  },
]
