"use client"

import * as React from "react"
import { Menu, Plus } from "lucide-react"

import { useIsMobile } from "@/hooks/use-mobile"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { ChatEmptyState } from "@/components/ask-glients/chat-empty-state"
import { ChatHistorySidebar } from "@/components/ask-glients/chat-history-sidebar"
import { ChatInput } from "@/components/ask-glients/chat-input"
import { ChatSourcePanel } from "@/components/ask-glients/chat-source-panel"
import { ChatThread } from "@/components/ask-glients/chat-thread"
import {
  type ChatConversation,
  type ChatMessage,
  type Citation,
  fallbackResponses,
  mockConversations,
} from "@/lib/chat-schema"
import { mockSources } from "@/lib/sources-schema"
import { mockInsights } from "@/lib/insights-schema"

let fallbackIndex = 0

export default function AskGlientsPage() {
  const isMobile = useIsMobile()

  const [conversations, setConversations] = React.useState<ChatConversation[]>(
    () => [...mockConversations]
  )
  const [activeConversationId, setActiveConversationId] = React.useState<
    string | null
  >(null)
  const [isStreaming, setIsStreaming] = React.useState(false)
  const [sourcePanelOpen, setSourcePanelOpen] = React.useState(false)
  const [activeCitation, setActiveCitation] = React.useState<Citation | null>(
    null
  )
  const [sidebarOpen, setSidebarOpen] = React.useState(false)
  const [sidebarCollapsed, setSidebarCollapsed] = React.useState(true)

  const activeConversation = conversations.find(
    (c) => c.id === activeConversationId
  )
  const activeMessages = activeConversation?.messages ?? []

  const handleSend = React.useCallback(
    (text: string) => {
      if (isStreaming) return

      const userMessage: ChatMessage = {
        id: `msg-${Date.now()}`,
        role: "user",
        content: text,
        timestamp: new Date().toISOString(),
      }

      if (!activeConversationId) {
        // Create new conversation
        const newConvId = `conv-${Date.now()}`
        const newConv: ChatConversation = {
          id: newConvId,
          title:
            text.length > 40 ? text.slice(0, 40) + "..." : text,
          messages: [userMessage],
          createdAt: new Date().toISOString(),
        }
        setConversations((prev) => [newConv, ...prev])
        setActiveConversationId(newConvId)

        // Simulate streaming response
        setIsStreaming(true)
        setTimeout(() => {
          const fallback = fallbackResponses[fallbackIndex % fallbackResponses.length]
          fallbackIndex++
          const assistantMessage: ChatMessage = {
            ...fallback,
            id: `msg-${Date.now()}-resp`,
            timestamp: new Date().toISOString(),
          }
          setConversations((prev) =>
            prev.map((c) =>
              c.id === newConvId
                ? { ...c, messages: [...c.messages, assistantMessage] }
                : c
            )
          )
          setIsStreaming(false)
        }, 1800)
      } else {
        // Add to existing conversation
        setConversations((prev) =>
          prev.map((c) =>
            c.id === activeConversationId
              ? { ...c, messages: [...c.messages, userMessage] }
              : c
          )
        )

        // Simulate streaming response
        setIsStreaming(true)
        setTimeout(() => {
          const fallback = fallbackResponses[fallbackIndex % fallbackResponses.length]
          fallbackIndex++
          const assistantMessage: ChatMessage = {
            ...fallback,
            id: `msg-${Date.now()}-resp`,
            timestamp: new Date().toISOString(),
          }
          setConversations((prev) =>
            prev.map((c) =>
              c.id === activeConversationId
                ? { ...c, messages: [...c.messages, assistantMessage] }
                : c
            )
          )
          setIsStreaming(false)
        }, 1800)
      }
    },
    [activeConversationId, isStreaming]
  )

  const handleNewChat = React.useCallback(() => {
    setActiveConversationId(null)
    setSidebarOpen(false)
  }, [])

  const handleSelectConversation = React.useCallback((id: string) => {
    setActiveConversationId(id)
    setSidebarOpen(false)
  }, [])

  const handleDeleteConversation = React.useCallback(
    (id: string) => {
      setConversations((prev) => prev.filter((c) => c.id !== id))
      if (activeConversationId === id) {
        setActiveConversationId(null)
      }
    },
    [activeConversationId]
  )

  const handleCitationClick = React.useCallback((citation: Citation) => {
    setActiveCitation(citation)
    setSourcePanelOpen(true)
  }, [])

  const handleFollowUp = React.useCallback(
    (text: string) => {
      handleSend(text)
    },
    [handleSend]
  )

  const sidebarContent = (
    <ChatHistorySidebar
      conversations={conversations}
      activeId={activeConversationId}
      onSelect={handleSelectConversation}
      onNewChat={handleNewChat}
      onDelete={handleDeleteConversation}
      collapsed={sidebarCollapsed}
      onToggleCollapse={() => setSidebarCollapsed((prev) => !prev)}
      isMobile={false}
    />
  )

  const mobileSidebarContent = (
    <ChatHistorySidebar
      conversations={conversations}
      activeId={activeConversationId}
      onSelect={handleSelectConversation}
      onNewChat={handleNewChat}
      onDelete={handleDeleteConversation}
      collapsed={false}
      onToggleCollapse={() => {}}
      isMobile={true}
    />
  )

  return (
    <div className="flex h-[calc(100svh-4rem)] flex-col p-4 pt-0 md:h-[calc(100svh-5rem)] lg:p-6 lg:pt-0">
      {/* Page Header */}
      <div className="flex shrink-0 items-center justify-between pb-4">
        <div className="flex items-center gap-3">
          {isMobile && (
            <Button
              variant="ghost"
              size="icon"
              className="size-8 lg:hidden"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu className="size-4" />
              <span className="sr-only">Toggle sidebar</span>
            </Button>
          )}
          <div>
            <h1 className="text-lg font-semibold tracking-tight md:text-2xl">
              Ask Glients
            </h1>
            <p className="hidden text-sm text-muted-foreground md:block">
              Chat with your product data &mdash; every answer links back to
              evidence
            </p>
          </div>
        </div>
        <Button
          variant="outline"
          size="icon"
          className="shrink-0 md:size-auto md:px-3 md:py-1.5"
          onClick={handleNewChat}
        >
          <Plus className="size-4" />
          <span className="hidden md:inline">New Chat</span>
        </Button>
      </div>

      {/* Product context pill — desktop only */}
      <div className="mb-3 hidden shrink-0 items-center md:flex">
        <Badge variant="secondary" className="text-xs font-normal">
          Talking about: Dozeel &middot; {mockSources.length} sources &middot;{" "}
          {mockInsights.length} insights
        </Badge>
      </div>

      {/* Main content area */}
      <div className="flex min-h-0 flex-1 overflow-hidden rounded-lg border">
        {/* Desktop sidebar */}
        {!isMobile && sidebarContent}

        {/* Mobile sidebar sheet */}
        {isMobile && (
          <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
            <SheetContent side="left" className="w-[220px] p-0" showCloseButton={false}>
              <SheetHeader className="sr-only">
                <SheetTitle>Conversations</SheetTitle>
              </SheetHeader>
              {mobileSidebarContent}
            </SheetContent>
          </Sheet>
        )}

        {/* Chat area */}
        <div className="flex min-h-0 flex-1 flex-col">
          {activeConversation ? (
            <ChatThread
              messages={activeMessages}
              onCitationClick={handleCitationClick}
              onSendFollowUp={handleFollowUp}
              isStreaming={isStreaming}
            />
          ) : (
            <ChatEmptyState
              onQuestionClick={handleSend}
              sourceCount={mockSources.length}
            />
          )}

          <ChatInput
            onSend={handleSend}
            disabled={isStreaming}
          />
        </div>
      </div>

      {/* Source detail panel */}
      <ChatSourcePanel
        open={sourcePanelOpen}
        onOpenChange={setSourcePanelOpen}
        citation={activeCitation}
      />
    </div>
  )
}
