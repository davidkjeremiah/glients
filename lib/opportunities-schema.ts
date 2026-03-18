import { z } from "zod"

export const impactEnum = z.enum(["low", "medium", "high"])
export const effortEnum = z.enum(["low", "medium", "high"])
export const opportunityStatusEnum = z.enum([
  "new",
  "reviewed",
  "spec_generated",
  "dismissed",
])

export const evidenceSchema = z.object({
  id: z.number(),
  quote: z.string(),
  sourceName: z.string(),
  sourceId: z.number(),
  sentiment: z.string(),
  insightTitle: z.string(),
  insightId: z.number(),
  relevance: z.number().min(0).max(1),
})

export const contradictionSchema = z.object({
  id: z.number(),
  statement: z.string(),
  sources: z.array(z.string()),
  implication: z.string(),
})

export const relatedOpportunitySchema = z.object({
  id: z.number(),
  title: z.string(),
  confidence: z.number(),
  reason: z.string(),
})

export const opportunitySchema = z.object({
  id: z.number(),
  title: z.string(),
  confidence: z.number().min(0).max(100),
  impact: impactEnum,
  effort: effortEnum,
  status: opportunityStatusEnum,
  summary: z.string(),
  sourceCount: z.number(),
  insightCount: z.number(),
  evidence: z.array(evidenceSchema),
  contradictions: z.array(contradictionSchema),
  segments: z.array(z.string()),
  relatedOpportunities: z.array(relatedOpportunitySchema),
  reasoning: z.string(),
  createdAt: z.string(),
  dismissReason: z.string().optional(),
  specId: z.number().nullable(),
})

export type Opportunity = z.infer<typeof opportunitySchema>
export type Evidence = z.infer<typeof evidenceSchema>
export type Contradiction = z.infer<typeof contradictionSchema>
export type RelatedOpportunity = z.infer<typeof relatedOpportunitySchema>
export type OpportunityStatus = z.infer<typeof opportunityStatusEnum>
export type Impact = z.infer<typeof impactEnum>
export type Effort = z.infer<typeof effortEnum>

export const OPPORTUNITY_STATUSES: { value: OpportunityStatus; label: string }[] = [
  { value: "new", label: "New" },
  { value: "reviewed", label: "Reviewed" },
  { value: "spec_generated", label: "Spec Generated" },
  { value: "dismissed", label: "Dismissed" },
]

export const IMPACT_LEVELS: { value: Impact; label: string }[] = [
  { value: "low", label: "Low" },
  { value: "medium", label: "Medium" },
  { value: "high", label: "High" },
]

export const EFFORT_LEVELS: { value: Effort; label: string }[] = [
  { value: "low", label: "Low" },
  { value: "medium", label: "Medium" },
  { value: "high", label: "High" },
]

export const SORT_OPTIONS = [
  { value: "recommended", label: "Recommended" },
  { value: "confidence", label: "Highest confidence" },
  { value: "impact", label: "Highest impact" },
  { value: "effort", label: "Lowest effort" },
  { value: "evidence", label: "Most evidence" },
  { value: "newest", label: "Newest" },
]

export const FILTER_OPTIONS = [
  { value: "all", label: "All" },
  { value: "high_confidence", label: "High confidence" },
  { value: "new", label: "New" },
  { value: "has_spec", label: "Has spec" },
  { value: "dismissed", label: "Dismissed" },
]

export function confidenceBadgeClass(confidence: number) {
  if (confidence >= 80)
    return "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
  if (confidence >= 60)
    return "bg-blue-500/15 text-blue-600 dark:text-blue-400"
  return "bg-purple-500/15 text-purple-600 dark:text-purple-400"
}

export function impactBadgeClass(impact: string) {
  switch (impact) {
    case "high":
      return "bg-red-500/15 text-red-600 dark:text-red-400"
    case "medium":
      return "bg-amber-500/15 text-amber-600 dark:text-amber-400"
    default:
      return "bg-muted text-muted-foreground"
  }
}

export function effortBadgeClass(effort: string) {
  switch (effort) {
    case "low":
      return "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
    case "medium":
      return "bg-amber-500/15 text-amber-600 dark:text-amber-400"
    default:
      return "bg-red-500/15 text-red-600 dark:text-red-400"
  }
}

export function statusDotClass(status: string) {
  switch (status) {
    case "new":
      return "bg-blue-500"
    case "reviewed":
      return "bg-emerald-500"
    case "spec_generated":
      return "bg-purple-500"
    case "dismissed":
      return "bg-muted-foreground"
    default:
      return "bg-muted-foreground"
  }
}

export function statusLabel(status: string) {
  return OPPORTUNITY_STATUSES.find((s) => s.value === status)?.label ?? status
}

export function relevanceBadgeClass(relevance: number) {
  if (relevance >= 0.8)
    return "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
  if (relevance >= 0.6)
    return "bg-blue-500/15 text-blue-600 dark:text-blue-400"
  return "bg-purple-500/15 text-purple-600 dark:text-purple-400"
}

export const mockOpportunities: Opportunity[] = [
  {
    id: 1,
    title: "Guided Onboarding Wizard",
    confidence: 92,
    impact: "high",
    effort: "medium",
    status: "new",
    summary:
      "Multiple sources consistently report that the onboarding flow is the primary drop-off point for new users. Users get confused at step 3, where the progress bar disappears and they lose context on what to do next. The evidence is strong across interviews, surveys, and support tickets.\n\nThis represents a significant opportunity because onboarding directly impacts activation rates and time-to-value. Users who complete onboarding are 3x more likely to convert to paid plans. A guided wizard that walks users through initial setup would address the most frequently cited pain point.\n\nThe evidence is reinforced by the fact that users who do complete setup praise the dashboard experience — the problem isn't the product itself, but getting there.",
    sourceCount: 8,
    insightCount: 12,
    evidence: [
      {
        id: 101,
        quote: "I got confused at step 3 and didn't know where to go next. The progress bar disappeared and I thought it was done.",
        sourceName: "Q4 Customer Interviews Batch",
        sourceId: 1,
        sentiment: "frustrated",
        insightTitle: "Onboarding drop-off at step 3",
        insightId: 1,
        relevance: 0.96,
      },
      {
        id: 102,
        quote: "It would be great if there was a step-by-step wizard that walks me through the initial configuration.",
        sourceName: "Q4 Customer Interviews Batch",
        sourceId: 1,
        sentiment: "neutral",
        insightTitle: "Guided setup wizard request",
        insightId: 2,
        relevance: 0.94,
      },
      {
        id: 103,
        quote: "The initial setup required reading through 3 different docs pages. A single getting-started guide would help.",
        sourceName: "Onboarding Feedback Survey",
        sourceId: 9,
        sentiment: "frustrated",
        insightTitle: "Setup complexity for new users",
        insightId: 17,
        relevance: 0.91,
      },
      {
        id: 104,
        quote: "When I try to import a CSV with special characters, it just shows a spinner forever and never gives me an error message.",
        sourceName: "Q4 Customer Interviews Batch",
        sourceId: 1,
        sentiment: "frustrated",
        insightTitle: "CSV import fails silently",
        insightId: 4,
        relevance: 0.78,
      },
      {
        id: 105,
        quote: "I couldn't find any documentation on how to import data from Salesforce. Had to figure it out by trial and error.",
        sourceName: "Onboarding Feedback Survey",
        sourceId: 9,
        sentiment: "frustrated",
        insightTitle: "Documentation gaps for data import",
        insightId: 18,
        relevance: 0.74,
      },
      {
        id: 106,
        quote: "Importing our existing data took over 2 hours. For a tool that promises quick setup, that's way too long.",
        sourceName: "Onboarding Feedback Survey",
        sourceId: 9,
        sentiment: "frustrated",
        insightTitle: "Slow initial data import",
        insightId: 19,
        relevance: 0.71,
      },
    ],
    contradictions: [
      {
        id: 1001,
        statement: "2 power users preferred the manual setup process because it gave them more control over configuration options.",
        sources: ["Sales Call Recordings - Enterprise", "Intercom Chat Logs - Premium"],
        implication: "Consider offering both a guided wizard for new users and an advanced manual setup option for power users who want fine-grained control.",
      },
    ],
    segments: ["New users", "Small teams", "Non-technical PMs"],
    relatedOpportunities: [
      {
        id: 3,
        title: "Data Import Pipeline Overhaul",
        confidence: 85,
        reason: "Both address onboarding friction. Improving data import would directly reduce the setup time that frustrates new users during onboarding.",
      },
    ],
    reasoning:
      "Clustering: 12 insights across 8 sources were grouped based on semantic similarity around themes of \"onboarding\", \"setup\", \"getting started\", and \"first-time experience\".\n\nConfidence factors:\n  + Mentioned by 8 of 12 interview participants (strong signal)\n  + Consistent frustration across surveys, interviews, and support tickets\n  + 3 users explicitly requested a wizard or guided flow\n  + Onboarding feedback survey had 234 respondents with similar themes\n  - 2 power users preferred manual setup (segment-specific preference)\n  - No A/B test data to quantify exact drop-off rate\n\nImpact assessment: High — onboarding is the #1 gate to activation. Users who complete setup praise the product; the bottleneck is getting them there.\n\nEffort assessment: Medium — requires new wizard UI component, progress tracking state, and updates to the existing setup flow. Estimated 3-4 weeks.",
    createdAt: "2025-02-01",
    specId: null,
  },
  {
    id: 2,
    title: "Advanced Reporting & Custom Date Ranges",
    confidence: 85,
    impact: "high",
    effort: "medium",
    status: "reviewed",
    summary:
      "Users across reviews, surveys, and analyst reports consistently flag reporting as a gap. The current options (7/30/90 day presets) are too rigid for teams that need quarterly, sprint-aligned, or custom reporting periods.\n\nThis opportunity has strategic importance because reporting is a daily workflow for PMs and team leads. Competitors are ahead on analytics depth, which was specifically called out in the Forrester report. Addressing this would close a competitive gap while solving a real user pain point.\n\nThe evidence spans multiple segments — from individual PMs wanting flexible date ranges to enterprise teams needing cohort analysis and funnel tracking.",
    sourceCount: 6,
    insightCount: 8,
    evidence: [
      {
        id: 201,
        quote: "I need to generate reports for specific date ranges but the only options are last 7 days, 30 days, or 90 days.",
        sourceName: "G2 Reviews - January 2025",
        sourceId: 2,
        sentiment: "frustrated",
        insightTitle: "Custom date range reporting needed",
        insightId: 6,
        relevance: 0.95,
      },
      {
        id: 202,
        quote: "Compared to competitors, the analytics features are surface-level. We need cohort analysis and funnel tracking.",
        sourceName: "Forrester Report Excerpts",
        sourceId: 12,
        sentiment: "neutral",
        insightTitle: "Analytics depth gap vs competitors",
        insightId: 23,
        relevance: 0.92,
      },
      {
        id: 203,
        quote: "I need to export all our data to CSV for quarterly reporting but can only export one page at a time.",
        sourceName: "Zendesk Tickets - Week 4",
        sourceId: 4,
        sentiment: "frustrated",
        insightTitle: "Missing bulk export functionality",
        insightId: 25,
        relevance: 0.84,
      },
    ],
    contradictions: [],
    segments: ["PMs", "Team leads", "Enterprise analytics teams"],
    relatedOpportunities: [
      {
        id: 3,
        title: "Data Import Pipeline Overhaul",
        confidence: 85,
        reason: "Better data import enables richer reporting. These could be built in sequence — import first, then reporting on the richer dataset.",
      },
    ],
    reasoning:
      "Clustering: 8 insights across 6 sources grouped around \"reporting\", \"analytics\", \"date range\", \"export\", and \"dashboard customization\".\n\nConfidence factors:\n  + Forrester report explicitly identified analytics as a gap\n  + 6 unique sources mention reporting limitations\n  + G2 reviews show this is visible to potential customers\n  + No contradicting evidence found\n  - Effort estimate is uncertain — analytics infrastructure may need deeper changes\n\nImpact assessment: High — daily workflow for core users, competitive differentiator.\n\nEffort assessment: Medium — custom date picker UI, backend query flexibility, export enhancement. Could be phased: date ranges first, cohort analysis later.",
    createdAt: "2025-01-30",
    specId: 1,
  },
  {
    id: 3,
    title: "Data Import Pipeline Overhaul",
    confidence: 85,
    impact: "high",
    effort: "low",
    status: "new",
    summary:
      "The data import experience is broken in multiple ways: CSV imports fail silently with special characters, Salesforce integration lacks documentation, and initial imports take too long. These issues compound during onboarding, where first impressions matter most.\n\nFixing the import pipeline has outsized impact because it unblocks multiple user journeys — from onboarding to ongoing data sync. The issues are well-understood and largely technical debt rather than new feature development.\n\nThe effort is relatively low because most fixes are error handling improvements and documentation — not architectural changes.",
    sourceCount: 5,
    insightCount: 7,
    evidence: [
      {
        id: 301,
        quote: "When I try to import a CSV with special characters, it just shows a spinner forever and never gives me an error message.",
        sourceName: "Q4 Customer Interviews Batch",
        sourceId: 1,
        sentiment: "frustrated",
        insightTitle: "CSV import fails silently",
        insightId: 4,
        relevance: 0.97,
      },
      {
        id: 302,
        quote: "Importing our existing data took over 2 hours. For a tool that promises quick setup, that's way too long.",
        sourceName: "Onboarding Feedback Survey",
        sourceId: 9,
        sentiment: "frustrated",
        insightTitle: "Slow initial data import",
        insightId: 19,
        relevance: 0.93,
      },
      {
        id: 303,
        quote: "I couldn't find any documentation on how to import data from Salesforce. Had to figure it out by trial and error.",
        sourceName: "Onboarding Feedback Survey",
        sourceId: 9,
        sentiment: "frustrated",
        insightTitle: "Documentation gaps for data import",
        insightId: 18,
        relevance: 0.88,
      },
    ],
    contradictions: [],
    segments: ["New users", "Salesforce users", "Enterprise data teams"],
    relatedOpportunities: [
      {
        id: 1,
        title: "Guided Onboarding Wizard",
        confidence: 92,
        reason: "Import issues are a major contributor to onboarding friction. Fixing imports would make the onboarding wizard more effective.",
      },
    ],
    reasoning:
      "Clustering: 7 insights across 5 sources grouped around \"import\", \"CSV\", \"data migration\", \"error handling\".\n\nConfidence factors:\n  + Clear, reproducible technical issues (not subjective)\n  + Impacts both new and existing users\n  + Low-hanging fruit — mostly error handling and documentation\n  - Limited to data-import-specific workflows\n\nImpact assessment: High — unblocks onboarding and ongoing data workflows.\n\nEffort assessment: Low — error messages, progress indicators, documentation. Most fixes are incremental.",
    createdAt: "2025-01-29",
    specId: null,
  },
  {
    id: 4,
    title: "Mobile Experience Parity",
    confidence: 76,
    impact: "medium",
    effort: "high",
    status: "new",
    summary:
      "Mobile users consistently report that the mobile experience feels like an afterthought. The web version is slow to load, buttons are too small for touch, and many desktop features are missing entirely.\n\nWhile mobile isn't the primary platform for most PM workflows, the gap is causing NPS detractor commentary and creating a perception of product immaturity. The effort is high because it requires responsive design overhaul across multiple surfaces.\n\nThis is a strategic question: does Glients need full mobile parity, or would targeted mobile improvements (read-only dashboard, notifications) address the core need?",
    sourceCount: 4,
    insightCount: 5,
    evidence: [
      {
        id: 401,
        quote: "I can't do half the things on mobile that I can on desktop. It feels like an afterthought.",
        sourceName: "G2 Reviews - January 2025",
        sourceId: 2,
        sentiment: "frustrated",
        insightTitle: "Mobile app lacks feature parity",
        insightId: 7,
        relevance: 0.94,
      },
      {
        id: 402,
        quote: "The mobile web version is slow to load and some buttons are too small to tap accurately.",
        sourceName: "NPS Survey - Wave 14",
        sourceId: 3,
        sentiment: "frustrated",
        insightTitle: "Mobile experience needs improvement",
        insightId: 11,
        relevance: 0.91,
      },
    ],
    contradictions: [
      {
        id: 1002,
        statement: "3 enterprise users indicated they exclusively use the desktop version and don't need mobile support.",
        sources: ["Sales Call Recordings - Enterprise", "NPS Survey - Wave 14"],
        implication: "Mobile parity may be segment-dependent. Consider targeted mobile improvements (dashboard view, notifications) rather than full feature parity to optimize effort-to-impact ratio.",
      },
    ],
    segments: ["Mobile users", "Field teams", "Executives on-the-go"],
    relatedOpportunities: [],
    reasoning:
      "Clustering: 5 insights across 4 sources grouped around \"mobile\", \"responsive\", \"touch\", \"feature parity\".\n\nConfidence factors:\n  + Consistent sentiment across reviews and surveys\n  + NPS detractor theme — directly impacts growth metrics\n  - Only 4 sources (moderate evidence base)\n  - Enterprise segment doesn't prioritize mobile\n  - High effort may not justify medium impact\n\nImpact assessment: Medium — affects NPS and perception, but most core workflows are desktop-first.\n\nEffort assessment: High — requires responsive overhaul across multiple pages, touch optimization, possible native app considerations.",
    createdAt: "2025-01-28",
    specId: null,
  },
  {
    id: 5,
    title: "Enterprise SSO & Role-Based Access",
    confidence: 93,
    impact: "high",
    effort: "medium",
    status: "spec_generated",
    summary:
      "Enterprise customers have made SSO and RBAC hard requirements for adoption. SAML-based SSO is non-negotiable for security teams, and the current all-admin access model is a blocker for larger organizations.\n\nThis is the highest-confidence opportunity because it came directly from enterprise sales calls where deals are blocked pending these features. The v3.2 SSO issues have amplified urgency — existing customers are experiencing login failures.\n\nThe business case is clear: enterprise deals represent the largest revenue opportunity, and SSO/RBAC is the gate.",
    sourceCount: 6,
    insightCount: 8,
    evidence: [
      {
        id: 501,
        quote: "SAML-based SSO is a hard requirement for our security team. We cannot proceed without it.",
        sourceName: "Sales Call Recordings - Enterprise",
        sourceId: 7,
        sentiment: "neutral",
        insightTitle: "SSO integration via SAML required",
        insightId: 13,
        relevance: 0.98,
      },
      {
        id: 502,
        quote: "We need to restrict what different team members can see and do. Right now everyone has admin access.",
        sourceName: "Sales Call Recordings - Enterprise",
        sourceId: 7,
        sentiment: "neutral",
        insightTitle: "Role-based access controls needed",
        insightId: 14,
        relevance: 0.95,
      },
      {
        id: 503,
        quote: "Since the update, our team keeps getting 403 errors when trying to log in via SSO.",
        sourceName: "Zendesk Tickets - Week 4",
        sourceId: 4,
        sentiment: "frustrated",
        insightTitle: "SSO login failures after v3.2",
        insightId: 16,
        relevance: 0.89,
      },
    ],
    contradictions: [],
    segments: ["Enterprise security teams", "IT administrators", "Large organizations"],
    relatedOpportunities: [],
    reasoning:
      "Clustering: 8 insights across 6 sources grouped around \"SSO\", \"SAML\", \"RBAC\", \"permissions\", \"security\", \"enterprise\".\n\nConfidence factors:\n  + Directly blocking enterprise sales (revenue impact)\n  + SAML SSO called a \"hard requirement\" by multiple prospects\n  + V3.2 SSO bug creating urgency for existing customers\n  + No contradicting evidence\n  + Enterprise segment is clear and high-value\n\nImpact assessment: High — blocks enterprise adoption and revenue.\n\nEffort assessment: Medium — SAML integration, role/permission model, admin UI. Can leverage existing auth infrastructure.",
    createdAt: "2025-01-27",
    specId: 2,
  },
  {
    id: 6,
    title: "Pricing & Packaging Restructure",
    confidence: 82,
    impact: "high",
    effort: "low",
    status: "new",
    summary:
      "Pricing is a recurring theme across surveys, reviews, and sales calls. Small teams find per-seat pricing unaffordable, mid-market customers want a tier between basic and enterprise, and some enterprise customers feel they're overpaying for features they don't use.\n\nThis is a churn signal — users are explicitly evaluating alternatives and considering downgrades. The pricing conversation is happening in public (G2 reviews) and private (NPS surveys), which means it's affecting both retention and acquisition.\n\nThe effort is low because it's primarily a business/strategy decision, not an engineering project. The implementation is plan tier changes and billing updates.",
    sourceCount: 5,
    insightCount: 7,
    evidence: [
      {
        id: 601,
        quote: "We're a 5-person startup and the per-seat pricing makes this tool unaffordable for us.",
        sourceName: "NPS Survey - Wave 14",
        sourceId: 3,
        sentiment: "frustrated",
        insightTitle: "Pricing too high for small teams",
        insightId: 8,
        relevance: 0.95,
      },
      {
        id: 602,
        quote: "We're evaluating cheaper alternatives. Unless there's a pricing adjustment, we'll likely switch at renewal.",
        sourceName: "NPS Survey - Wave 14",
        sourceId: 3,
        sentiment: "frustrated",
        insightTitle: "Considering alternatives due to cost",
        insightId: 24,
        relevance: 0.93,
      },
      {
        id: 603,
        quote: "A free tier with basic features would let us evaluate properly before committing to a paid plan.",
        sourceName: "NPS Survey - Wave 14",
        sourceId: 3,
        sentiment: "neutral",
        insightTitle: "Free tier or extended trial requested",
        insightId: 9,
        relevance: 0.87,
      },
      {
        id: 604,
        quote: "We're paying for Enterprise but only using about 30% of the features. A mid-tier plan would be ideal.",
        sourceName: "Sales Call Recordings - Enterprise",
        sourceId: 7,
        sentiment: "neutral",
        insightTitle: "Considering downgrade due to unused features",
        insightId: 28,
        relevance: 0.81,
      },
      {
        id: 605,
        quote: "Why is API access locked behind the enterprise plan? Even basic read-only API access would help us.",
        sourceName: "NPS Survey - Wave 14",
        sourceId: 3,
        sentiment: "frustrated",
        insightTitle: "API access on all plans",
        insightId: 12,
        relevance: 0.76,
      },
    ],
    contradictions: [
      {
        id: 1003,
        statement: "Enterprise customers who use the full feature set consider the pricing fair for the value delivered.",
        sources: ["Sales Call Recordings - Enterprise"],
        implication: "The pricing issue may be about packaging (offering the right features at each tier) rather than absolute price reduction. A restructured tier system could address both segments.",
      },
    ],
    segments: ["Small teams", "Startups", "Mid-market", "Cost-sensitive buyers"],
    relatedOpportunities: [],
    reasoning:
      "Clustering: 7 insights across 5 sources grouped around \"pricing\", \"cost\", \"tier\", \"plan\", \"churn\", \"alternative\".\n\nConfidence factors:\n  + Active churn signals — users explicitly evaluating alternatives\n  + Consistent across NPS (quantitative) and interviews (qualitative)\n  + Public visibility on G2 reviews affects acquisition\n  + 1 contradiction: enterprise users find pricing fair (segment-specific)\n\nImpact assessment: High — directly affects retention and revenue.\n\nEffort assessment: Low — primarily business strategy and billing configuration, not engineering.",
    createdAt: "2025-01-26",
    specId: null,
  },
  {
    id: 7,
    title: "API Rate Limit & Developer Experience",
    confidence: 71,
    impact: "medium",
    effort: "medium",
    status: "dismissed",
    summary:
      "Developer-focused feedback highlights API rate limits as too restrictive and webhook documentation as unclear. While the developer experience is generally praised (clear docs, well-maintained SDK), specific pain points around rate limiting during peak hours and webhook event type documentation create friction.\n\nThis opportunity is lower confidence because it affects a smaller user segment (developers integrating via API) and the core DX is already strong. However, for API-heavy customers, these issues are significant blockers.",
    sourceCount: 3,
    insightCount: 4,
    evidence: [
      {
        id: 701,
        quote: "We hit the API rate limit constantly during peak hours. The current 100 req/min is not enough for our use case.",
        sourceName: "Intercom Chat Logs - Premium",
        sourceId: 10,
        sentiment: "frustrated",
        insightTitle: "API rate limits are too restrictive",
        insightId: 27,
        relevance: 0.92,
      },
      {
        id: 702,
        quote: "The webhook setup page doesn't explain what each event type does. I had to test them all manually.",
        sourceName: "Intercom Chat Logs - Premium",
        sourceId: 10,
        sentiment: "frustrated",
        insightTitle: "Webhook configuration confusion",
        insightId: 21,
        relevance: 0.85,
      },
    ],
    contradictions: [
      {
        id: 1004,
        statement: "Multiple users praised the API documentation quality and SDK maintainability as best-in-class.",
        sources: ["User Onboarding Guide", "G2 Reviews - January 2025"],
        implication: "The core developer experience is strong. Focus improvements narrowly on rate limits and webhook docs rather than a broader DX overhaul.",
      },
    ],
    segments: ["API developers", "Integration engineers"],
    relatedOpportunities: [],
    reasoning:
      "Clustering: 4 insights across 3 sources grouped around \"API\", \"rate limit\", \"webhook\", \"developer\".\n\nConfidence factors:\n  + Clear, specific technical pain points\n  + Premium tier customers affected (high-value)\n  - Only 3 sources (limited evidence base)\n  - Developer segment is smaller than core PM audience\n  - Strong positive DX feedback partially offsets\n\nImpact assessment: Medium — affects API-heavy segment, not core workflow.\n\nEffort assessment: Medium — rate limit infrastructure changes, documentation updates.",
    createdAt: "2025-01-25",
    dismissReason: "Evidence too weak — only 3 sources, and core DX is already strong.",
    specId: null,
  },
]
