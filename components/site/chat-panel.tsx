"use client"

import { useEffect, useRef, useState } from "react"
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"
import { Bot, Loader2, RotateCcw, SendHorizontal, Sparkles, UserRound } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type Message = { role: "user" | "model"; text: string }

const API_URL = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000").replace(/\/$/, "")

const STARTERS = [
  "Which waste types do you collect?",
  "How do I request a pickup?",
  "How is plastic recycled?",
  "Tips to reduce kitchen waste",
]

const WELCOME: Message = {
  role: "model",
  text: "Hi! I'm the **GreenBin Assistant** 🌱 Ask me about waste categories, recycling or how pickups work.",
}

export function ChatPanel({ className }: { className?: string }) {
  const [messages, setMessages] = useState<Message[]>([WELCOME])
  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const listRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" })
  }, [messages, loading])

  const send = async (text: string) => {
    const question = text.trim()
    if (!question || loading) return
    if (question.length > 2000) return setError("Please keep your message under 2000 characters.")

    setError("")
    setInput("")
    // the welcome message is UI only, the API gets the real conversation
    // only the last turns are sent, and long answers are shortened to keep the request small
    const history = [...messages.filter((m) => m !== WELCOME), { role: "user" as const, text: question }]
      .slice(-20)
      .map((m) => (m.role === "model" && m.text.length > 4000 ? { ...m, text: m.text.slice(0, 4000) } : m))
    setMessages((prev) => [...prev, { role: "user", text: question }, { role: "model", text: "" }])
    setLoading(true)

    try {
      const res = await fetch(`${API_URL}/api/v1/ai/chat`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ messages: history }),
      })
      if (!res.ok || !res.body) {
        const body = await res.json().catch(() => ({}))
        throw new Error(body.message || "The assistant could not answer right now.")
      }

      // read the streamed answer chunk by chunk
      const reader = res.body.getReader()
      const decoder = new TextDecoder()
      let answer = ""
      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        answer += decoder.decode(value, { stream: true })
        const partial = answer
        setMessages((prev) => [...prev.slice(0, -1), { role: "model", text: partial }])
      }
      if (!answer.trim()) throw new Error("The assistant sent an empty answer. Please try again.")
    } catch (err) {
      setMessages((prev) => prev.slice(0, -1))
      setError(err instanceof Error ? err.message : "Something went wrong.")
    } finally {
      setLoading(false)
    }
  }

  const waiting = loading && messages[messages.length - 1]?.text === ""

  return (
    <div className={cn("flex h-full flex-col", className)}>
      <div ref={listRef} className="flex-1 space-y-4 overflow-y-auto p-4" aria-live="polite">
        {messages.map((m, i) =>
          m.role === "model" && !m.text ? null : (
            <div key={i} className={cn("flex gap-2.5", m.role === "user" && "flex-row-reverse")}>
              <span
                className={cn(
                  "grid size-8 shrink-0 place-items-center rounded-full",
                  m.role === "user" ? "bg-secondary text-secondary-foreground" : "bg-primary text-primary-foreground"
                )}
              >
                {m.role === "user" ? <UserRound className="size-4" /> : <Bot className="size-4" />}
              </span>
              <div
                className={cn(
                  "max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed",
                  m.role === "user"
                    ? "rounded-tr-sm bg-primary text-primary-foreground"
                    : "rounded-tl-sm border bg-card"
                )}
              >
                {m.role === "user" ? (
                  <p className="whitespace-pre-wrap">{m.text}</p>
                ) : (
                  <div className="space-y-2 [&_a]:text-primary [&_a]:underline [&_li]:ml-4 [&_ol]:list-decimal [&_strong]:font-semibold [&_table]:text-xs [&_td]:border [&_td]:px-2 [&_th]:border [&_th]:px-2 [&_ul]:list-disc">
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>{m.text.replace(/<br\s*\/?>/gi, " ")}</ReactMarkdown>
                  </div>
                )}
              </div>
            </div>
          )
        )}
        {waiting && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span className="grid size-8 place-items-center rounded-full bg-primary text-primary-foreground">
              <Bot className="size-4" />
            </span>
            <span className="flex gap-1">
              <span className="size-2 animate-bounce rounded-full bg-primary [animation-delay:-0.3s]" />
              <span className="size-2 animate-bounce rounded-full bg-primary [animation-delay:-0.15s]" />
              <span className="size-2 animate-bounce rounded-full bg-primary" />
            </span>
            Thinking...
          </div>
        )}
        {messages.length === 1 && (
          <div className="flex flex-wrap gap-2 pt-2">
            {STARTERS.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => send(s)}
                className="flex cursor-pointer items-center gap-1 rounded-full border bg-background px-3 py-1.5 text-xs font-medium transition hover:border-primary hover:text-primary"
              >
                <Sparkles className="size-3" /> {s}
              </button>
            ))}
          </div>
        )}
        {error && (
          <p role="alert" className="rounded-xl bg-destructive/10 px-3 py-2 text-sm text-destructive">
            {error}
          </p>
        )}
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          send(input)
        }}
        className="flex items-end gap-2 border-t p-3"
      >
        {messages.length > 1 && (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label="Start a new chat"
            disabled={loading}
            onClick={() => {
              setMessages([WELCOME])
              setError("")
            }}
          >
            <RotateCcw />
          </Button>
        )}
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault()
              send(input)
            }
          }}
          rows={1}
          maxLength={2000}
          placeholder="Ask about recycling..."
          aria-label="Your message"
          className="max-h-28 min-h-10 flex-1 resize-none rounded-xl border bg-background px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring/40"
        />
        <Button type="submit" size="icon" disabled={loading || !input.trim()} aria-label="Send message">
          {loading ? <Loader2 className="animate-spin" /> : <SendHorizontal />}
        </Button>
      </form>
    </div>
  )
}
