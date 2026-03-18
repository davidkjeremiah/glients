import { z } from "zod"

export const sourceTypeEnum = z.enum([
  "interviews",
  "surveys",
  "support",
  "product_docs",
  "notes",
  "other",
])

export const sourceStatusEnum = z.enum([
  "processing",
  "processed",
  "failed",
  "context",
  "transcribing",
  "uploading",
])

export const sentimentEnum = z.enum(["positive", "neutral", "negative"])

export const sourceSchema = z.object({
  id: z.number(),
  name: z.string(),
  type: sourceTypeEnum,
  status: sourceStatusEnum,
  uploadedAt: z.string(),
  size: z.string(),
  insights: z.number(),
  sentiment: sentimentEnum,
  summary: z.string(),
  rawContent: z.string(),
  format: z.string(),
  processingTime: z.string().nullable().optional(),
  participantInfo: z.string().nullable().optional(),
  rowCount: z.number().nullable().optional(),
  columnHeaders: z.array(z.string()).nullable().optional(),
})

export const sourceInsightSchema = z.object({
  id: z.number(),
  category: z.string(),
  text: z.string(),
  confidence: z.number(),
  quote: z.string().nullable().optional(),
  tags: z.array(z.string()),
  sentiment: sentimentEnum,
})

export type Source = z.infer<typeof sourceSchema>
export type SourceInsight = z.infer<typeof sourceInsightSchema>
export type SourceType = z.infer<typeof sourceTypeEnum>
export type SourceStatus = z.infer<typeof sourceStatusEnum>

export const SOURCE_TYPES: { value: SourceType; label: string }[] = [
  { value: "interviews", label: "Interviews" },
  { value: "surveys", label: "Surveys" },
  { value: "support", label: "Support" },
  { value: "product_docs", label: "Product Docs" },
  { value: "notes", label: "Notes" },
  { value: "other", label: "Other" },
]

export const STATUS_OPTIONS: { value: SourceStatus; label: string }[] = [
  { value: "processing", label: "Processing" },
  { value: "processed", label: "Processed" },
  { value: "failed", label: "Failed" },
  { value: "context", label: "Context" },
  { value: "transcribing", label: "Transcribing" },
  { value: "uploading", label: "Uploading" },
]

export const mockSources: Source[] = [
  {
    id: 1,
    name: "Q4 Customer Interviews Batch",
    type: "interviews",
    status: "processed",
    uploadedAt: "2025-01-28",
    size: "2.4 MB",
    insights: 23,
    sentiment: "neutral",
    summary:
      "Collection of 12 customer interview transcripts covering product satisfaction, feature requests, and pain points around the onboarding flow.",
    rawContent:
      "Interviewer: Tell me about your experience with the onboarding process.\n\nParticipant 1 (Sarah, PM at Acme Corp): Honestly, it was rougher than I expected. We got through the first two steps fine — account creation, inviting team members — but then step three, the data import, just killed our momentum. We spent almost 45 minutes trying to figure out the CSV format requirements. There were no clear error messages, just a generic 'import failed' toast.\n\nInterviewer: How did that affect your team's adoption?\n\nParticipant 1: Half my team gave up that day. I had to schedule a follow-up session just to get everyone back on track. If there had been a guided wizard or even a sample CSV template, it would have saved us hours.\n\nInterviewer: What about the dashboard itself, once you got past onboarding?\n\nParticipant 1: The dashboard is great, actually. The layout is intuitive — I could find everything I needed without reading docs. The integration setup was the smoothest part of the whole experience.\n\n---\n\nParticipant 2 (Jake, Engineering Lead at StartupXYZ): The API documentation was solid but the onboarding flow assumes you're a non-technical user. I wanted to skip straight to the API setup but had to click through five screens of basic tutorials first.\n\n[Transcript continues for 10 more participants...]",
    format: ".docx",
    processingTime: "34.2s",
    participantInfo:
      "12 participants across enterprise (4), mid-market (5), and startup (3) segments. Roles: PM (5), Engineering (4), Design (3).",
  },
  {
    id: 2,
    name: "G2 Reviews - January 2025",
    type: "notes",
    status: "processed",
    uploadedAt: "2025-01-25",
    size: "840 KB",
    insights: 18,
    sentiment: "positive",
    summary:
      "Aggregated G2 reviews from January. Majority praise ease of use and integrations; recurring complaints about reporting limitations.",
    rawContent:
      "★★★★★ \"Best integration setup I've ever used\" — ReviewerA, Mid-Market\nThe marketplace has dozens of pre-built connectors. We had Slack, Jira, and Salesforce hooked up in under an hour. Honestly blown away.\n\n★★★★☆ \"Great product, needs better reporting\" — ReviewerB, Enterprise\nWe love the core product but the reporting is too basic for our needs. No custom date ranges, no export to PDF, and the charts can't be filtered by segment.\n\n★★★☆☆ \"Mobile app is an afterthought\" — ReviewerC, Small Business\nDesktop experience is 10/10 but the mobile app is missing half the features. Can't even view reports on my phone.\n\n★★★★★ \"Customer support is incredible\" — ReviewerD, Startup\nHad an issue with our API integration and the support team jumped on a call within 20 minutes. Issue resolved same day.\n\n[87 more reviews...]",
    format: ".txt",
    processingTime: "12.8s",
  },
  {
    id: 3,
    name: "NPS Survey - Wave 14",
    type: "surveys",
    status: "processed",
    uploadedAt: "2025-01-22",
    size: "1.1 MB",
    insights: 31,
    sentiment: "neutral",
    summary:
      "Quarterly NPS survey with 842 respondents. Score improved from 42 to 47. Key detractor themes: pricing and mobile experience.",
    rawContent:
      "respondent_id,score,segment,role,comment\n1001,9,enterprise,PM,\"Love the product, use it daily for stakeholder updates\"\n1002,3,startup,founder,\"Way too expensive for a 5-person team. Need a startup plan.\"\n1003,7,mid-market,designer,\"Good but mobile app needs work. Can't review insights on the go.\"\n1004,10,enterprise,VP Product,\"Game changer for our product strategy. Worth every penny.\"\n1005,2,startup,CTO,\"Pricing doesn't scale. We'd need enterprise plan for basic API access.\"\n1006,8,mid-market,PM,\"Solid product. Would love custom date ranges in reporting.\"\n1007,6,enterprise,analyst,\"Useful but the learning curve is steep for non-technical users.\"\n[835 more rows...]",
    format: ".csv",
    processingTime: "28.6s",
    rowCount: 842,
    columnHeaders: ["respondent_id", "score", "segment", "role", "comment"],
  },
  {
    id: 4,
    name: "Zendesk Tickets - Week 4",
    type: "support",
    status: "processed",
    uploadedAt: "2025-01-20",
    size: "3.6 MB",
    insights: 14,
    sentiment: "negative",
    summary:
      "Support tickets from the last week of January. Spike in SSO-related issues after the v3.2 release. Average resolution time increased.",
    rawContent:
      "Ticket #4521 — Priority: High — Status: Resolved\nSubject: SSO login broken after v3.2 update\nCustomer: Acme Corp (Enterprise)\nDescription: Since the v3.2 update, our SAML SSO integration is returning 403 errors. Users can't log in. This is blocking our entire team.\nResolution: Configuration migration issue in v3.2. Hotfix deployed within 4 hours.\n\nTicket #4522 — Priority: Medium — Status: Resolved\nSubject: CSV export includes wrong date format\nCustomer: DataFlow Inc (Mid-Market)\nDescription: Exported CSV has dates in MM/DD/YYYY but our system needs ISO 8601. Can we configure this?\nResolution: Added date format option to export settings in v3.2.1.\n\nTicket #4523 — Priority: Critical — Status: Open\nSubject: Data loss during bulk import\nCustomer: TechStart (Startup)\nDescription: Imported 500 records but only 312 showed up. No error messages. Where are the missing records?\n\n[47 more tickets...]",
    format: ".json",
    processingTime: "18.4s",
  },
  {
    id: 5,
    name: "Product Launch Debrief Notes",
    type: "notes",
    status: "processing",
    uploadedAt: "2025-02-01",
    size: "560 KB",
    insights: 0,
    sentiment: "positive",
    summary:
      "Internal notes collected around the new feature launch event. Analysis is currently in progress.",
    rawContent:
      "Launch Debrief — Feature: Advanced Integrations v2\nDate: Jan 30, 2025\nAttendees: Product (Sarah, Mike), Engineering (Jake, Lisa), Design (Chris)\n\nKey Takeaways:\n- Launch day went smoothly, zero downtime\n- 340 new signups in first 48 hours (vs 180 target)\n- Slack integration most popular (62% of new setups)\n- Three minor bugs reported, all P3, patched within 24h\n- Customer feedback overwhelmingly positive on marketplace UX\n\nAction Items:\n- Add Notion integration by end of Q1 (Jake)\n- Create video walkthrough for top 5 integrations (Chris)\n- Schedule follow-up survey in 2 weeks (Sarah)",
    format: ".md",
    processingTime: null,
  },
  {
    id: 6,
    name: "API Documentation v3.2",
    type: "product_docs",
    status: "context",
    uploadedAt: "2025-01-18",
    size: "920 KB",
    insights: 0,
    sentiment: "neutral",
    summary:
      "Product documentation for the v3.2 API release. Used as background context for AI analysis — does not generate insights directly.",
    rawContent:
      "# API Reference v3.2\n\n## Authentication\nAll API requests require a Bearer token in the Authorization header.\n\n```\nAuthorization: Bearer <your-api-key>\n```\n\n## Endpoints\n\n### GET /api/v3/sources\nReturns a paginated list of sources for the authenticated product.\n\nQuery Parameters:\n- `page` (integer, default: 1)\n- `per_page` (integer, default: 20, max: 100)\n- `type` (string, optional): Filter by source type\n- `status` (string, optional): Filter by processing status\n\nResponse:\n```json\n{\n  \"data\": [...],\n  \"meta\": { \"total\": 142, \"page\": 1, \"per_page\": 20 }\n}\n```\n\n[Full documentation continues...]",
    format: ".pdf",
    processingTime: "8.2s",
  },
  {
    id: 7,
    name: "Sales Call Recordings - Enterprise",
    type: "interviews",
    status: "processed",
    uploadedAt: "2025-01-15",
    size: "5.2 MB",
    insights: 27,
    sentiment: "positive",
    summary:
      "Transcribed enterprise sales calls. Common themes: security requirements, integration capabilities, and custom reporting needs.",
    rawContent:
      "Call 1 — Prospect: GlobalFinance Inc (Enterprise, 2000+ employees)\nSales Rep: David | Duration: 42 min\n\nDavid: So what are the must-haves for your team?\n\nProspect (CTO): SSO is non-negotiable. We need SAML-based single sign-on that integrates with our Okta setup. Without that, we can't even begin the procurement process.\n\nDavid: Absolutely, we support SAML SSO on our Enterprise plan.\n\nProspect: Good. The other thing is role-based access. We have 15 product teams and each needs their own workspace with granular permissions. View-only for stakeholders, edit for PMs, admin for leads.\n\nDavid: That's on our roadmap for Q2. Currently we have basic role support — admin and member.\n\nProspect: That might be a dealbreaker. We can't have junior analysts accessing the same data as VPs. Custom RBAC is a hard requirement.\n\n---\n\nCall 2 — Prospect: HealthTech Solutions (Enterprise, 500 employees)\n[Transcript continues...]",
    format: ".mp3",
    processingTime: "156.3s",
    participantInfo:
      "6 enterprise prospects. Industries: Finance (2), Healthcare (1), SaaS (2), Retail (1). Decision makers: CTO (3), VP Product (2), Head of Engineering (1).",
  },
  {
    id: 8,
    name: "App Store Reviews - iOS",
    type: "notes",
    status: "failed",
    uploadedAt: "2025-01-30",
    size: "380 KB",
    insights: 0,
    sentiment: "neutral",
    summary:
      "iOS App Store reviews from the past 30 days. Import failed due to API rate limiting. Retry recommended.",
    rawContent: "",
    format: ".json",
    processingTime: null,
  },
  {
    id: 9,
    name: "Onboarding Feedback Survey",
    type: "surveys",
    status: "processed",
    uploadedAt: "2025-01-12",
    size: "720 KB",
    insights: 16,
    sentiment: "negative",
    summary:
      "Post-onboarding survey responses from 234 new users. Key issues: setup complexity, missing documentation, and slow initial data import.",
    rawContent:
      "user_id,onboarding_score,time_to_first_value,biggest_pain_point,would_recommend\nu_1001,3,45min,\"Data import was confusing, no sample templates\",No\nu_1002,7,15min,\"None, setup was smooth\",Yes\nu_1003,2,60min+,\"Couldn't figure out CSV format requirements\",No\nu_1004,5,30min,\"Documentation was outdated for v3.2\",Maybe\nu_1005,8,10min,\"Wish there was a quick-start wizard\",Yes\nu_1006,1,abandoned,\"Gave up after three failed imports\",No\nu_1007,6,25min,\"Integration setup was easy, but data import was painful\",Maybe\n[227 more rows...]",
    format: ".csv",
    processingTime: "15.2s",
    rowCount: 234,
    columnHeaders: [
      "user_id",
      "onboarding_score",
      "time_to_first_value",
      "biggest_pain_point",
      "would_recommend",
    ],
  },
  {
    id: 10,
    name: "Intercom Chat Logs - Premium",
    type: "support",
    status: "processed",
    uploadedAt: "2025-01-10",
    size: "1.8 MB",
    insights: 11,
    sentiment: "neutral",
    summary:
      "Chat support logs from premium tier customers. Frequent topics: billing questions, API usage limits, and webhook configuration.",
    rawContent:
      "Chat #8801 — Customer: Premium User (Mid-Market)\nAgent: Alex | Duration: 12 min\n\nCustomer: Hey, I'm trying to set up webhooks but the documentation doesn't mention the retry policy. What happens if our endpoint is down?\n\nAlex: Great question! We retry failed webhooks 3 times with exponential backoff — 1 min, 5 min, then 30 min. After 3 failures, the webhook is marked as failed and you'll get an email notification.\n\nCustomer: Perfect, that works for us. One more thing — is there a way to see webhook delivery logs?\n\nAlex: Not yet in the UI, but you can use the API endpoint GET /api/v3/webhooks/logs. We're working on adding this to the dashboard in Q2.\n\n[156 more chat logs...]",
    format: ".json",
    processingTime: "22.1s",
  },
  {
    id: 11,
    name: "User Onboarding Guide",
    type: "product_docs",
    status: "processed",
    uploadedAt: "2024-12-15",
    size: "440 KB",
    insights: 0,
    sentiment: "positive",
    summary:
      "Product onboarding documentation used for contextual grounding. Generally positive sentiment around developer experience.",
    rawContent:
      "# User Onboarding Guide\n\n## Getting Started\nWelcome to the platform! This guide will walk you through the key steps to get your team up and running.\n\n### Step 1: Create Your Account\nVisit app.example.com/signup and enter your work email. You'll receive a verification link within 60 seconds.\n\n### Step 2: Invite Your Team\nNavigate to Settings → Team and click \"Invite Members.\" You can invite up to 50 members on the Growth plan.\n\n### Step 3: Import Your Data\nGo to Sources → Upload and drag your files into the upload zone. We support CSV, PDF, DOCX, and more.\n\nPro tip: Use our sample CSV template to ensure your data imports correctly on the first try.\n\n[Guide continues with 15 more sections...]",
    format: ".docx",
    processingTime: "6.4s",
  },
  {
    id: 12,
    name: "Forrester Report Excerpts",
    type: "product_docs",
    status: "processed",
    uploadedAt: "2025-01-08",
    size: "1.5 MB",
    insights: 0,
    sentiment: "neutral",
    summary:
      "Key excerpts from the Forrester Wave report covering our category. Strengths noted in integration ecosystem; gaps in analytics depth.",
    rawContent:
      "Forrester Wave™: Product Analytics Platforms, Q4 2024\n\nExcerpt — Vendor Profile: [Product Name]\n\nStrengths:\n- Integration ecosystem rated highest among evaluated vendors (4.8/5)\n- Time-to-value significantly faster than category average\n- Customer satisfaction scores above 90th percentile\n\nWeaknesses:\n- Analytics and reporting capabilities below category leaders\n- Limited custom visualization options\n- Mobile experience rated below average\n- Advanced segmentation features still maturing\n\nOverall Score: 3.8/5 — Strong Performer\nRecommendation: Best fit for teams prioritizing ease of integration and speed of deployment over advanced analytics capabilities.\n\n[Additional sections redacted for confidentiality...]",
    format: ".pdf",
    processingTime: "10.1s",
  },
  {
    id: 13,
    name: "Beta Tester Interviews - v4",
    type: "interviews",
    status: "transcribing",
    uploadedAt: "2025-02-03",
    size: "1.9 MB",
    insights: 0,
    sentiment: "neutral",
    summary:
      "Interview recordings with 8 beta testers for the upcoming v4 release. Transcription and analysis in progress.",
    rawContent: "",
    format: ".mp4",
    processingTime: null,
    participantInfo:
      "8 beta testers from the early access program. Mix of existing customers (5) and new prospects (3).",
  },
  {
    id: 14,
    name: "Customer Success Playbook",
    type: "product_docs",
    status: "uploading",
    uploadedAt: "2025-02-04",
    size: "2.1 MB",
    insights: 0,
    sentiment: "neutral",
    summary:
      "Internal playbook for customer success workflows. Currently being uploaded to the platform.",
    rawContent: "",
    format: ".docx",
    processingTime: null,
  },
]

export const mockInsights: Record<number, SourceInsight[]> = {
  1: [
    {
      id: 101,
      category: "Pain Point",
      text: "Onboarding takes too many steps and users drop off at step 3",
      confidence: 92,
      quote:
        "We spent almost 45 minutes trying to figure out the CSV format requirements.",
      tags: ["onboarding", "ux", "data-import"],
      sentiment: "negative",
    },
    {
      id: 102,
      category: "Feature Request",
      text: "Users want a guided wizard for initial setup",
      confidence: 87,
      quote:
        "If there had been a guided wizard or even a sample CSV template, it would have saved us hours.",
      tags: ["onboarding", "wizard", "ux"],
      sentiment: "neutral",
    },
    {
      id: 103,
      category: "Praise",
      text: "Dashboard layout is intuitive and easy to navigate",
      confidence: 78,
      quote:
        "The dashboard is great, actually. The layout is intuitive — I could find everything I needed without reading docs.",
      tags: ["dashboard", "ux", "navigation"],
      sentiment: "positive",
    },
    {
      id: 104,
      category: "Pain Point",
      text: "Data import from CSV frequently fails without clear error messages",
      confidence: 85,
      quote:
        "There were no clear error messages, just a generic 'import failed' toast.",
      tags: ["data-import", "csv", "error-handling"],
      sentiment: "negative",
    },
  ],
  2: [
    {
      id: 201,
      category: "Praise",
      text: "Easiest integration setup compared to competitors",
      confidence: 94,
      quote:
        "We had Slack, Jira, and Salesforce hooked up in under an hour. Honestly blown away.",
      tags: ["integrations", "setup", "marketplace"],
      sentiment: "positive",
    },
    {
      id: 202,
      category: "Feature Request",
      text: "Need more granular reporting and custom date ranges",
      confidence: 81,
      quote:
        "No custom date ranges, no export to PDF, and the charts can't be filtered by segment.",
      tags: ["reporting", "date-ranges", "export"],
      sentiment: "negative",
    },
    {
      id: 203,
      category: "Pain Point",
      text: "Mobile app lacks feature parity with desktop",
      confidence: 76,
      quote:
        "Desktop experience is 10/10 but the mobile app is missing half the features.",
      tags: ["mobile", "feature-parity"],
      sentiment: "negative",
    },
  ],
  3: [
    {
      id: 301,
      category: "Pain Point",
      text: "Pricing is perceived as too high for small teams",
      confidence: 88,
      quote: "Way too expensive for a 5-person team. Need a startup plan.",
      tags: ["pricing", "startup", "plans"],
      sentiment: "negative",
    },
    {
      id: 302,
      category: "Feature Request",
      text: "Request for a free tier or extended trial period",
      confidence: 82,
      quote:
        "Pricing doesn't scale. We'd need enterprise plan for basic API access.",
      tags: ["pricing", "free-tier", "api-access"],
      sentiment: "negative",
    },
    {
      id: 303,
      category: "Praise",
      text: "Customer support response time is excellent",
      confidence: 91,
      quote: null,
      tags: ["support", "response-time"],
      sentiment: "positive",
    },
    {
      id: 304,
      category: "Pain Point",
      text: "Mobile experience needs significant improvement",
      confidence: 79,
      quote:
        "Good but mobile app needs work. Can't review insights on the go.",
      tags: ["mobile", "ux"],
      sentiment: "negative",
    },
    {
      id: 305,
      category: "Feature Request",
      text: "API access should be available on all plans",
      confidence: 74,
      quote: null,
      tags: ["api-access", "pricing", "plans"],
      sentiment: "neutral",
    },
  ],
  7: [
    {
      id: 701,
      category: "Feature Request",
      text: "Enterprise SSO with SAML is a hard requirement",
      confidence: 96,
      quote:
        "SSO is non-negotiable. We need SAML-based single sign-on that integrates with our Okta setup.",
      tags: ["sso", "saml", "enterprise", "security"],
      sentiment: "neutral",
    },
    {
      id: 702,
      category: "Feature Request",
      text: "Custom role-based access controls needed",
      confidence: 89,
      quote:
        "We can't have junior analysts accessing the same data as VPs. Custom RBAC is a hard requirement.",
      tags: ["rbac", "permissions", "enterprise"],
      sentiment: "negative",
    },
    {
      id: 703,
      category: "Praise",
      text: "Integration marketplace saves significant dev time",
      confidence: 84,
      quote: null,
      tags: ["integrations", "marketplace", "developer-experience"],
      sentiment: "positive",
    },
  ],
}
