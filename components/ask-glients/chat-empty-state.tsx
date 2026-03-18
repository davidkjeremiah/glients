"use client"

import Link from "next/link"
import { FileText, MessageCircleQuestion, Upload } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { type SuggestedQuestion, suggestedQuestions } from "@/lib/chat-schema"

function QuestionCard({
  question,
  onClick,
}: {
  question: SuggestedQuestion
  onClick: (text: string) => void
}) {
  return (
    <button
      onClick={() => onClick(question.text)}
      className="flex flex-col gap-1.5 rounded-lg border p-2.5 text-left transition-colors hover:bg-muted/50 md:gap-2 md:p-4"
    >
      <Badge
        variant="secondary"
        className="w-fit text-[9px] text-muted-foreground md:text-[10px]"
      >
        {question.category}
      </Badge>
      <p className="text-xs md:text-sm">{question.text}</p>
    </button>
  )
}

export function ChatEmptyState({
  onQuestionClick,
  sourceCount,
}: {
  onQuestionClick: (text: string) => void
  sourceCount: number
}) {
  if (sourceCount === 0) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-3 px-4 md:gap-4">
        <div className="flex size-10 items-center justify-center rounded-full bg-muted md:size-16">
          <FileText className="size-5 text-muted-foreground md:size-8" />
        </div>
        <div className="max-w-sm text-center">
          <h2 className="text-base font-semibold md:text-lg">
            Glients doesn&apos;t have any data yet.
          </h2>
          <p className="mt-1 text-xs text-muted-foreground md:text-sm">
            Upload customer interviews, feedback, or surveys and Glients will be
            able to answer questions about what your users want.
          </p>
        </div>
        <Button asChild>
          <Link href="/sources">
            <Upload className="size-4" />
            Upload Your First Source
          </Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="flex flex-1 flex-col items-center gap-4 px-4 pt-8 md:justify-center md:gap-6 md:pt-0">
      <div className="flex flex-col items-center gap-2 md:gap-3">
        <div className="flex size-10 items-center justify-center rounded-full bg-muted md:size-16">
          <MessageCircleQuestion className="size-5 text-muted-foreground md:size-8" />
        </div>
        <div className="text-center">
          <h2 className="text-base font-semibold md:text-lg">
            <span className="mr-1 text-primary">✦</span>
            Ask Glients
          </h2>
          <p className="mt-1 text-xs text-muted-foreground md:text-sm">
            Ask anything about your product data. Every answer is grounded in
            your sources.
          </p>
        </div>
      </div>
      <div className="grid w-full max-w-2xl grid-cols-1 gap-2 sm:grid-cols-2 md:gap-3">
        {suggestedQuestions.map((q) => (
          <QuestionCard key={q.text} question={q} onClick={onQuestionClick} />
        ))}
      </div>
    </div>
  )
}
