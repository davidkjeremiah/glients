export interface Citation {
  index: number
  sourceId: number
  sourceName: string
  sourceType: string
  quote: string
  insightId?: number
}

export interface ChatAction {
  label: string
  icon: string
}

export interface ChatMessage {
  id: string
  role: "user" | "assistant"
  content: string
  citations?: Citation[]
  followUps?: string[]
  actions?: ChatAction[]
  timestamp: string
}

export interface ChatConversation {
  id: string
  title: string
  messages: ChatMessage[]
  createdAt: string
}

export interface SuggestedQuestion {
  text: string
  category: string
}

export const suggestedQuestions: SuggestedQuestion[] = [
  {
    text: "What are the biggest pain points users are reporting?",
    category: "Pain Points",
  },
  {
    text: "Summarize what enterprise customers are asking for",
    category: "Segments",
  },
  {
    text: "Which opportunities have the strongest evidence?",
    category: "Opportunities",
  },
]

export const mockConversations: ChatConversation[] = [
  {
    id: "conv-1",
    title: "Top pain points analysis",
    createdAt: "2025-02-01T10:30:00Z",
    messages: [
      {
        id: "msg-1-1",
        role: "user",
        content: "What are the top pain points users are reporting?",
        timestamp: "2025-02-01T10:30:00Z",
      },
      {
        id: "msg-1-2",
        role: "assistant",
        content:
          "Based on analysis across your sources, here are the top pain points:\n\n**1. Onboarding Drop-off (92% confidence)**\nMultiple users report getting confused at step 3 of the onboarding flow, where the progress bar disappears [1]. This is the most frequently cited friction point, with users requesting a guided wizard to walk them through initial configuration [2].\n\n**2. CSV Import Failures (85% confidence)**\nUsers experience silent failures when importing CSVs with special characters — the UI shows a spinner indefinitely without error feedback [3].\n\n**3. Mobile Experience Gaps (76-79% confidence)**\nThe mobile web version is perceived as an afterthought. Users report missing feature parity with desktop [4] and UI elements that are too small for touch interaction [5].\n\nThese pain points span 8 unique sources and represent the strongest negative signal clusters in your data.",
        citations: [
          {
            index: 1,
            sourceId: 1,
            sourceName: "Q4 Customer Interviews Batch",
            sourceType: "interviews",
            quote:
              "I got confused at step 3 and didn't know where to go next. The progress bar disappeared and I thought it was done.",
            insightId: 1,
          },
          {
            index: 2,
            sourceId: 1,
            sourceName: "Q4 Customer Interviews Batch",
            sourceType: "interviews",
            quote:
              "It would be great if there was a step-by-step wizard that walks me through the initial configuration.",
            insightId: 2,
          },
          {
            index: 3,
            sourceId: 1,
            sourceName: "Q4 Customer Interviews Batch",
            sourceType: "interviews",
            quote:
              "When I try to import a CSV with special characters, it just shows a spinner forever and never gives me an error message.",
            insightId: 4,
          },
          {
            index: 4,
            sourceId: 2,
            sourceName: "G2 Reviews - January 2025",
            sourceType: "notes",
            quote:
              "I can't do half the things on mobile that I can on desktop. It feels like an afterthought.",
            insightId: 7,
          },
          {
            index: 5,
            sourceId: 3,
            sourceName: "NPS Survey - Wave 14",
            sourceType: "surveys",
            quote:
              "The mobile web version is slow to load and some buttons are too small to tap accurately.",
            insightId: 11,
          },
        ],
        followUps: [
          "How does onboarding compare across segments?",
          "Show me the exact quotes about CSV issues",
          "What positive feedback offsets these pain points?",
        ],
        actions: [
          { label: "Dig deeper", icon: "search" },
          { label: "Generate spec", icon: "file-text" },
          { label: "View insights", icon: "lightbulb" },
        ],
        timestamp: "2025-02-01T10:30:05Z",
      },
      {
        id: "msg-1-3",
        role: "user",
        content: "How does onboarding compare across segments?",
        timestamp: "2025-02-01T10:31:00Z",
      },
      {
        id: "msg-1-4",
        role: "assistant",
        content:
          "Here's how onboarding feedback breaks down by segment:\n\n**New Users & Small Teams**\nThis group reports the highest friction. The setup process requires reading multiple documentation pages [1], and the initial data import takes too long for teams expecting quick setup [2].\n\n**Non-technical PMs**\nThey specifically request a guided wizard approach — the current setup assumes technical familiarity that many PMs don't have [3].\n\n**Enterprise / Power Users**\nInterestingly, 2 power users actually preferred the manual setup because it gave them more control over configuration. This suggests a dual-path approach: guided wizard for new users, advanced manual option for power users.\n\nThe strongest signal is from new users and small teams, who make up the majority of onboarding feedback sources.",
        citations: [
          {
            index: 1,
            sourceId: 9,
            sourceName: "Onboarding Feedback Survey",
            sourceType: "surveys",
            quote:
              "The initial setup required reading through 3 different docs pages. A single getting-started guide would help.",
            insightId: 17,
          },
          {
            index: 2,
            sourceId: 9,
            sourceName: "Onboarding Feedback Survey",
            sourceType: "surveys",
            quote:
              "Importing our existing data took over 2 hours. For a tool that promises quick setup, that's way too long.",
            insightId: 19,
          },
          {
            index: 3,
            sourceId: 1,
            sourceName: "Q4 Customer Interviews Batch",
            sourceType: "interviews",
            quote:
              "It would be great if there was a step-by-step wizard that walks me through the initial configuration.",
            insightId: 2,
          },
        ],
        followUps: [
          "What would a guided onboarding wizard look like?",
          "Show me the enterprise power user feedback",
        ],
        actions: [
          { label: "Dig deeper", icon: "search" },
          { label: "Generate spec", icon: "file-text" },
          { label: "View insights", icon: "lightbulb" },
        ],
        timestamp: "2025-02-01T10:31:05Z",
      },
    ],
  },
  {
    id: "conv-2",
    title: "Enterprise vs small team comparison",
    createdAt: "2025-01-30T14:15:00Z",
    messages: [
      {
        id: "msg-2-1",
        role: "user",
        content: "Compare enterprise vs small team feedback",
        timestamp: "2025-01-30T14:15:00Z",
      },
      {
        id: "msg-2-2",
        role: "assistant",
        content:
          "Here's a side-by-side comparison of enterprise vs. small team feedback:\n\n**Enterprise Teams — Primary Concerns:**\n- **SSO & Security (96% confidence):** SAML-based SSO is a hard requirement for security teams. Deals are being blocked until this is implemented [1].\n- **Role-Based Access (89% confidence):** Enterprise teams need to restrict what different team members can see and do — currently everyone has admin access [2].\n- **Integration quality:** The pre-built integrations are praised, saving weeks of development work [3].\n\n**Small Teams — Primary Concerns:**\n- **Pricing (88% confidence):** Per-seat pricing makes the tool unaffordable for 5-person startups [4].\n- **Free tier request (82% confidence):** Small teams want a free tier with basic features to evaluate before committing [5].\n- **Feature overload:** Some feel they're paying for Enterprise features they don't use.\n\n**Key Difference:** Enterprise blockers are feature-based (SSO, RBAC) while small team blockers are pricing-based. Addressing both requires different strategies — feature development vs. packaging restructure.",
        citations: [
          {
            index: 1,
            sourceId: 7,
            sourceName: "Sales Call Recordings - Enterprise",
            sourceType: "interviews",
            quote:
              "SAML-based SSO is a hard requirement for our security team. We cannot proceed without it.",
            insightId: 13,
          },
          {
            index: 2,
            sourceId: 7,
            sourceName: "Sales Call Recordings - Enterprise",
            sourceType: "interviews",
            quote:
              "We need to restrict what different team members can see and do. Right now everyone has admin access.",
            insightId: 14,
          },
          {
            index: 3,
            sourceId: 7,
            sourceName: "Sales Call Recordings - Enterprise",
            sourceType: "interviews",
            quote:
              "The pre-built integrations in the marketplace saved us weeks of development work.",
            insightId: 15,
          },
          {
            index: 4,
            sourceId: 3,
            sourceName: "NPS Survey - Wave 14",
            sourceType: "surveys",
            quote:
              "We're a 5-person startup and the per-seat pricing makes this tool unaffordable for us.",
            insightId: 8,
          },
          {
            index: 5,
            sourceId: 3,
            sourceName: "NPS Survey - Wave 14",
            sourceType: "surveys",
            quote:
              "A free tier with basic features would let us evaluate properly before committing to a paid plan.",
            insightId: 9,
          },
        ],
        followUps: [
          "What's blocking enterprise deals specifically?",
          "Are there churn signals related to pricing?",
          "Which segment generates more revenue?",
        ],
        actions: [
          { label: "Compare segments", icon: "git-compare" },
          { label: "View opportunity", icon: "rocket" },
          { label: "Generate spec", icon: "file-text" },
        ],
        timestamp: "2025-01-30T14:15:05Z",
      },
    ],
  },
  {
    id: "conv-3",
    title: "Churn signals overview",
    createdAt: "2025-01-28T09:00:00Z",
    messages: [
      {
        id: "msg-3-1",
        role: "user",
        content: "Show me all churn signals",
        timestamp: "2025-01-28T09:00:00Z",
      },
      {
        id: "msg-3-2",
        role: "assistant",
        content:
          "I found 3 direct churn signals across your data:\n\n**1. Pricing driving alternative evaluation (93% confidence)**\nUsers are explicitly evaluating cheaper alternatives and threatening to switch at renewal [1]. This is the strongest churn signal with high confidence.\n\n**2. Per-seat pricing barrier (88% confidence)**\nSmall teams (5-person startups) find the per-seat pricing model unaffordable [2]. This represents potential churn before conversion even happens.\n\n**3. Feature-tier mismatch (71% confidence)**\nEnterprise customers paying for the top tier feel they only use ~30% of features and are considering downgrading [3]. While not immediate churn, this signals revenue risk.\n\n**Common Thread:** All three signals connect to pricing and packaging. The churn risk isn't about product quality — users praise the collaboration features and developer experience — it's about value perception at each price tier.\n\n**Risk Assessment:** The combination of active alternative evaluation and downgrade consideration suggests pricing restructure should be prioritized to reduce churn risk.",
        citations: [
          {
            index: 1,
            sourceId: 3,
            sourceName: "NPS Survey - Wave 14",
            sourceType: "surveys",
            quote:
              "We're evaluating cheaper alternatives. Unless there's a pricing adjustment, we'll likely switch at renewal.",
            insightId: 24,
          },
          {
            index: 2,
            sourceId: 3,
            sourceName: "NPS Survey - Wave 14",
            sourceType: "surveys",
            quote:
              "We're a 5-person startup and the per-seat pricing makes this tool unaffordable for us.",
            insightId: 8,
          },
          {
            index: 3,
            sourceId: 7,
            sourceName: "Sales Call Recordings - Enterprise",
            sourceType: "interviews",
            quote:
              "We're paying for Enterprise but only using about 30% of the features. A mid-tier plan would be ideal.",
            insightId: 28,
          },
        ],
        followUps: [
          "Which segments are most at risk of churning?",
          "Is there positive feedback that might offset churn?",
          "What pricing changes would address these concerns?",
        ],
        actions: [
          { label: "Show contradictions", icon: "shuffle" },
          { label: "Dig deeper", icon: "search" },
          { label: "View insights", icon: "lightbulb" },
        ],
        timestamp: "2025-01-28T09:00:05Z",
      },
    ],
  },
]

/** Generic fallback responses for new user queries */
export const fallbackResponses: ChatMessage[] = [
  {
    id: "",
    role: "assistant",
    content:
      "Based on your data, I found several relevant insights across your sources.\n\n**Key Findings:**\n- Users consistently highlight onboarding friction as the primary pain point, with multiple requests for a guided setup wizard.\n- Enterprise customers have specific security requirements (SSO, RBAC) that are blocking deals.\n- Pricing and packaging concerns appear across multiple segments, from startups to enterprise.\n\nThe strongest evidence comes from customer interviews and NPS surveys, which provide both qualitative depth and quantitative breadth.\n\nWould you like me to dive deeper into any of these areas?",
    followUps: [
      "Tell me more about onboarding issues",
      "What are the enterprise requirements?",
      "Break down the pricing feedback",
    ],
    actions: [
      { label: "Dig deeper", icon: "search" },
      { label: "View insights", icon: "lightbulb" },
    ],
    timestamp: "",
  },
  {
    id: "",
    role: "assistant",
    content:
      "I've analyzed the sentiment distribution across your 14 sources:\n\n**Positive Sentiment (6 insights):**\n- Dashboard layout and UX are consistently praised\n- Integration setup is called \"best-in-class\"\n- Support response times receive strong positive marks\n- Collaboration features are a highlight\n\n**Negative Sentiment (14 insights):**\n- Onboarding and setup complexity dominate negative feedback\n- Mobile experience gaps are a recurring theme\n- Pricing concerns span multiple segments\n\n**Neutral Sentiment (8 insights):**\n- Feature requests (SSO, RBAC, date ranges) tend to be neutral in tone\n- Users frame these as requirements rather than complaints\n\nOverall, the negative-to-positive ratio suggests clear areas for improvement, but the positive feedback on core features indicates strong product-market fit.",
    followUps: [
      "Which sources have the most negative sentiment?",
      "Show me the positive quotes",
      "How has sentiment changed over time?",
    ],
    actions: [
      { label: "Dig deeper", icon: "search" },
      { label: "View insights", icon: "lightbulb" },
    ],
    timestamp: "",
  },
]
