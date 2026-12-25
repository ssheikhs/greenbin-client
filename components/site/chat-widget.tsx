"use client"

import { useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { Bot, X } from "lucide-react"
import { ChatPanel } from "@/components/site/chat-panel"

// floating AI assistant button, available on public pages and the customer dashboard
export function ChatWidget() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="fixed right-4 bottom-24 z-50 flex h-[min(560px,75vh)] w-[min(380px,calc(100vw-2rem))] flex-col overflow-hidden rounded-3xl border bg-background shadow-2xl"
            role="dialog"
            aria-label="GreenBin Assistant"
          >
            <div className="flex items-center gap-3 bg-primary px-4 py-3 text-primary-foreground">
              <span className="grid size-9 place-items-center rounded-full bg-white/15">
                <Bot className="size-5" />
              </span>
              <div>
                <p className="font-heading font-bold">GreenBin Assistant</p>
                <p className="text-xs opacity-80">AI help for waste & recycling</p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="ml-auto cursor-pointer rounded-full p-1.5 hover:bg-white/15"
                aria-label="Close assistant"
              >
                <X className="size-5" />
              </button>
            </div>
            <ChatPanel className="min-h-0 flex-1" />
          </motion.div>
        )}
      </AnimatePresence>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="fixed right-4 bottom-4 z-50 grid size-16 cursor-pointer place-items-center rounded-full bg-primary text-primary-foreground shadow-xl shadow-primary/30 transition hover:scale-105"
        aria-label={open ? "Close AI assistant" : "Open AI assistant"}
      >
        {open ? <X className="size-7" /> : <Bot className="size-7" />}
        {!open && <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-primary/30" />}
      </button>
    </>
  )
}
