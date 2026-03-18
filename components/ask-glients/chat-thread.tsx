"use client"

import * as React from "react"
import {
  ChevronDown,
  FileText,
  GitCompareArrows,
  Lightbulb,
  Rocket,
  Search,
  Shuffle,
} from "lucide-react"
import { toast } from "sonner"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { type ChatAction, type ChatMessage, type Citation } from "@/lib/chat-schema"
import { mockInsights } from "@/lib/insights-schema"

const ACTION_ICONS: Record<string, React.ReactNode> = {
  search: <Search className="size-3.5" />,
  "file-text": <FileText className="size-3.5" />,
  lightbulb: <Lightbulb className="size-3.5" />,
  rocket: <Rocket className="size-3.5" />,
  "git-compare": <GitCompareArrows className="size-3.5" />,
  shuffle: <Shuffle className="size-3.5" />,
}

/* ── Citation Badge ── */
function CitationBadge({
  citation,
  onCitationClick,
}: {
  citation: Citation
  onCitationClick: (citation: Citation) => void
}) {
  const insight = citation.insightId
    ? mockInsights.find((i) => i.id === citation.insightId)
    : null

  const categoryLabel = insight
    ? insight.category.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())
    : null

  return (
    <Popover>
      <PopoverTrigger asChild>
        <button className="mx-0.5 inline-flex size-5 items-center justify-center rounded-full bg-primary/15 text-[10px] font-semibold text-primary hover:bg-primary/25 transition-colors">
          {citation.index}
        </button>
      </PopoverTrigger>
      <PopoverContent
        className="w-72 p-3"
        side="top"
        align="center"
      >
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium">{citation.sourceName}</p>
            <Badge
              variant="outline"
              className="text-[10px] text-muted-foreground"
            >
              {citation.sourceType}
            </Badge>
          </div>
          <blockquote className="border-l-2 border-l-primary/30 pl-2 text-xs italic text-muted-foreground">
            &ldquo;{citation.quote.length > 120
              ? citation.quote.slice(0, 120) + "..."
              : citation.quote}&rdquo;
          </blockquote>
          {insight && (
            <p className="text-[10px] text-muted-foreground">
              {categoryLabel} · Sentiment: {insight.sentiment}
            </p>
          )}
          <Button
            variant="ghost"
            size="sm"
            className="mt-1 w-fit text-xs"
            onClick={() => onCitationClick(citation)}
          >
            View source &rarr;
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  )
}

/* ── Render content with inline citations ── */
function renderContent(
  content: string,
  citations: Citation[] | undefined,
  onCitationClick: (citation: Citation) => void
) {
  if (!citations || citations.length === 0) {
    return content.split("\n").map((line, i) => (
      <React.Fragment key={i}>
        {renderBoldText(line)}
        {i < content.split("\n").length - 1 && <br />}
      </React.Fragment>
    ))
  }

  const lines = content.split("\n")
  return lines.map((line, lineIdx) => {
    const parts: React.ReactNode[] = []
    const remaining = line
    let keyIdx = 0

    // Match [N] patterns
    const regex = /\[(\d+)\]/g
    let match: RegExpExecArray | null
    let lastIndex = 0

    regex.lastIndex = 0
    while ((match = regex.exec(remaining)) !== null) {
      // Text before citation
      if (match.index > lastIndex) {
        parts.push(
          <React.Fragment key={`t-${lineIdx}-${keyIdx++}`}>
            {renderBoldText(remaining.slice(lastIndex, match.index))}
          </React.Fragment>
        )
      }

      const citationIndex = parseInt(match[1], 10)
      const citation = citations.find((c) => c.index === citationIndex)
      if (citation) {
        parts.push(
          <CitationBadge
            key={`c-${lineIdx}-${keyIdx++}`}
            citation={citation}
            onCitationClick={onCitationClick}
          />
        )
      } else {
        parts.push(
          <span key={`u-${lineIdx}-${keyIdx++}`}>[{match[1]}]</span>
        )
      }

      lastIndex = regex.lastIndex
    }

    // Remaining text after last citation
    if (lastIndex < remaining.length) {
      parts.push(
        <React.Fragment key={`e-${lineIdx}-${keyIdx++}`}>
          {renderBoldText(remaining.slice(lastIndex))}
        </React.Fragment>
      )
    }

    return (
      <React.Fragment key={`line-${lineIdx}`}>
        {parts.length > 0 ? parts : renderBoldText(line)}
        {lineIdx < lines.length - 1 && <br />}
      </React.Fragment>
    )
  })
}

/* ── Render **bold** text ── */
function renderBoldText(text: string): React.ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*)/)
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={i}>{part.slice(2, -2)}</strong>
    }
    return <React.Fragment key={i}>{part}</React.Fragment>
  })
}

/* ── Source Card (collapsible) ── */
function SourceCard({
  citations,
  onCitationClick,
}: {
  citations: Citation[]
  onCitationClick: (citation: Citation) => void
}) {
  // Deduplicate sources
  const uniqueSources = citations.reduce<
    { sourceId: number; sourceName: string; sourceType: string }[]
  >((acc, c) => {
    if (!acc.find((s) => s.sourceId === c.sourceId)) {
      acc.push({
        sourceId: c.sourceId,
        sourceName: c.sourceName,
        sourceType: c.sourceType,
      })
    }
    return acc
  }, [])

  return (
    <Collapsible>
      <CollapsibleTrigger className="mt-2 flex w-full items-center gap-2 rounded-md border px-3 py-2 text-xs text-muted-foreground transition-colors hover:bg-muted [&[data-state=open]>svg]:rotate-180">
        <span className="font-medium">Sources</span>
        <Badge variant="secondary" className="text-[10px]">
          {uniqueSources.length}
        </Badge>
        <ChevronDown className="ml-auto size-3.5 transition-transform" />
      </CollapsibleTrigger>
      <CollapsibleContent>
        <div className="mt-1 flex flex-col gap-1 rounded-md border p-2">
          {uniqueSources.map((source) => {
            const firstCitation = citations.find(
              (c) => c.sourceId === source.sourceId
            )!
            return (
              <button
                key={source.sourceId}
                onClick={() => onCitationClick(firstCitation)}
                className="flex items-center justify-between rounded px-2 py-1.5 text-left text-xs transition-colors hover:bg-muted"
              >
                <span className="truncate">{source.sourceName}</span>
                <Badge variant="outline" className="ml-2 shrink-0 text-[10px]">
                  {source.sourceType}
                </Badge>
              </button>
            )
          })}
        </div>
      </CollapsibleContent>
    </Collapsible>
  )
}

/* ── Contextual Action Buttons ── */
function MessageActions({ actions }: { actions: ChatAction[] }) {
  if (!actions || actions.length === 0) return null

  return (
    <div className="mt-2 flex flex-wrap items-center gap-2">
      {actions.map((action) => (
        <Button
          key={action.label}
          variant="outline"
          size="sm"
          className="h-7 text-xs"
          onClick={() => toast.success(`${action.label} — coming soon`)}
        >
          {ACTION_ICONS[action.icon]}
          {action.label}
        </Button>
      ))}
    </div>
  )
}

/* ── Typing Indicator ── */
function TypingIndicator() {
  return (
    <div className="flex items-start gap-3">
      <Avatar size="sm">
        <AvatarFallback className="bg-primary text-primary-foreground text-xs">
          G
        </AvatarFallback>
      </Avatar>
      <div className="flex items-center gap-1 rounded-lg bg-muted px-4 py-3">
        <span className="size-2 animate-bounce rounded-full bg-muted-foreground/60 [animation-delay:0ms]" />
        <span className="size-2 animate-bounce rounded-full bg-muted-foreground/60 [animation-delay:150ms]" />
        <span className="size-2 animate-bounce rounded-full bg-muted-foreground/60 [animation-delay:300ms]" />
      </div>
    </div>
  )
}

/* ── Main Thread ── */
export function ChatThread({
  messages,
  onCitationClick,
  onSendFollowUp,
  isStreaming,
}: {
  messages: ChatMessage[]
  onCitationClick: (citation: Citation) => void
  onSendFollowUp: (text: string) => void
  isStreaming: boolean
}) {
  const scrollRef = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, isStreaming])

  return (
    <div
      ref={scrollRef}
      className="flex flex-1 flex-col gap-4 overflow-y-auto px-3 py-3 md:gap-6 md:px-4 md:py-4"
    >
      <div className="mx-auto w-full max-w-3xl flex flex-col gap-4 md:gap-6">
        {messages.map((message, idx) => {
          const isUser = message.role === "user"
          const isLastAssistant =
            message.role === "assistant" && idx === messages.length - 1

          return (
            <div key={message.id}>
              {isUser ? (
                /* User message — left-aligned with avatar */
                <div className="flex items-start gap-3">
                  <Avatar size="sm" className="mt-0.5 shrink-0">
                    <AvatarFallback className="bg-muted text-muted-foreground text-xs">
                      D
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col">
                    <p className="text-xs font-semibold mb-1">You</p>
                    <div className="text-xs md:text-sm">{message.content}</div>
                  </div>
                </div>
              ) : (
                /* Assistant message — left-aligned with avatar + label */
                <div className="flex items-start gap-3">
                  <Avatar size="sm" className="mt-0.5 shrink-0">
                    <AvatarFallback className="bg-primary text-primary-foreground text-xs">
                      G
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <p className="text-xs font-semibold mb-1 text-primary">Glients</p>
                    <div className="rounded-lg bg-muted px-3 py-2.5 text-xs leading-relaxed md:px-4 md:py-3 md:text-sm">
                      {renderContent(
                        message.content,
                        message.citations,
                        onCitationClick
                      )}
                    </div>

                    {/* Source card */}
                    {message.citations && message.citations.length > 0 && (
                      <SourceCard
                        citations={message.citations}
                        onCitationClick={onCitationClick}
                      />
                    )}

                    {/* Contextual action buttons */}
                    <MessageActions actions={message.actions ?? []} />

                    {/* Suggested follow-ups */}
                    {isLastAssistant &&
                      message.followUps &&
                      message.followUps.length > 0 &&
                      !isStreaming && (
                        <div className="mt-3 flex flex-wrap items-center gap-2">
                          <span className="text-xs font-medium text-muted-foreground">
                            Suggested:
                          </span>
                          {message.followUps.map((followUp) => (
                            <button
                              key={followUp}
                              onClick={() => onSendFollowUp(followUp)}
                              className="rounded-full border bg-background px-3 py-1.5 text-xs transition-colors hover:bg-muted"
                            >
                              {followUp}
                            </button>
                          ))}
                        </div>
                      )}
                  </div>
                </div>
              )}
            </div>
          )
        })}

        {isStreaming && <TypingIndicator />}
      </div>
    </div>
  )
}
