"use client";

import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { useI18n } from "@/lib/i18n/provider";
import { useT } from "@/lib/i18n/dash/useT";
import { cn } from "@/lib/cn";

type Message = { id: string; role: "user" | "assistant"; content: string };

const GREETING_ID = "mate-greeting";

export function MateAssistant() {
  const t = useT();
  const { locale } = useI18n();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const greeting: Message = {
    id: GREETING_ID,
    role: "assistant",
    content: t(
      "Hey, I'm Mate, your AI assistant. Ask me anything about ChesState, a property, or how investing here works.",
    ),
  };
  const thread = [greeting, ...messages];

  const onProject = pathname.startsWith("/dashboard/projects/");
  const suggestions = [
    onProject ? "Explain this property to me" : "How does investing from $9.99 work?",
    "What happens if a raise misses its target?",
    "Which payment methods can I use?",
  ];

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, busy]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  async function ask(text: string) {
    const question = text.trim();
    if (!question || busy) return;
    const next: Message[] = [
      ...messages,
      { id: `u-${Date.now()}`, role: "user", content: question },
    ];
    setMessages(next);
    setDraft("");
    setBusy(true);
    try {
      const response = await fetch("/api/mate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          locale,
          path: pathname,
          messages: next.map(({ role, content }) => ({ role, content })),
        }),
      });
      const data = (await response.json()) as { reply?: string };
      setMessages((current) => [
        ...current,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          content: data.reply || t("Sorry, I could not answer that right now. Please try again."),
        },
      ]);
    } catch {
      setMessages((current) => [
        ...current,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          content: t("Sorry, I could not answer that right now. Please try again."),
        },
      ]);
    } finally {
      setBusy(false);
    }
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    void ask(draft);
  }

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.section
            role="dialog"
            aria-label={t("Chat with Mate")}
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[75] flex flex-col bg-[#0B1D33] text-[#F8F6F0] sm:inset-auto sm:bottom-24 sm:end-6 sm:h-[min(620px,calc(100vh-130px))] sm:w-[390px] sm:overflow-hidden sm:rounded-3xl sm:border sm:border-white/10 sm:shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7)]"
          >
            <header className="flex items-center gap-3 border-b border-white/10 px-5 py-4">
              <MateOrb size={40} />
              <div className="min-w-0 flex-1">
                <p className="font-serif text-[20px] leading-tight">Mate</p>
                <p className="flex items-center gap-1.5 font-sans text-[12px] text-white/55">
                  <span className="h-1.5 w-1.5 rounded-full bg-mint" aria-hidden="true" />
                  {t("AI assistant · ChesState")}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={t("Close chat")}
                className="grid h-10 w-10 place-items-center rounded-full text-white/60 transition hover:bg-white/10 hover:text-white"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
              </button>
            </header>

            <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-5" aria-live="polite">
              {thread.map((message) => (
                <div
                  key={message.id}
                  className={cn("flex", message.role === "user" ? "justify-end" : "justify-start")}
                >
                  <p
                    className={cn(
                      "max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-2.5 font-sans text-[14px] leading-relaxed",
                      message.role === "user"
                        ? "rounded-ee-md bg-[#F8F6F0] text-[#0B1D33]"
                        : "rounded-es-md bg-white/[0.07] text-white/90",
                    )}
                  >
                    {message.content}
                  </p>
                </div>
              ))}

              {busy && (
                <div className="flex justify-start">
                  <p className="flex items-center gap-1 rounded-2xl rounded-es-md bg-white/[0.07] px-4 py-3" aria-label={t("Mate is typing")}>
                    {[0, 1, 2].map((dot) => (
                      <span
                        key={dot}
                        className="h-1.5 w-1.5 animate-bounce rounded-full bg-white/60"
                        style={{ animationDelay: `${dot * 120}ms` }}
                      />
                    ))}
                  </p>
                </div>
              )}

              {messages.length === 0 && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {suggestions.map((suggestion) => (
                    <button
                      key={suggestion}
                      type="button"
                      onClick={() => void ask(t(suggestion))}
                      className="rounded-full border border-white/15 px-3.5 py-2 text-start font-sans text-[13px] text-white/80 transition hover:border-[#E8C97A]/50 hover:text-white"
                    >
                      {t(suggestion)}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <form onSubmit={onSubmit} className="border-t border-white/10 p-3">
              <div className="flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] p-1.5 ps-4 focus-within:border-white/35">
                <label htmlFor="mate-input" className="sr-only">
                  {t("Ask Mate")}
                </label>
                <input
                  ref={inputRef}
                  id="mate-input"
                  value={draft}
                  onChange={(event) => setDraft(event.target.value)}
                  placeholder={t("Ask Mate anything…")}
                  maxLength={1500}
                  autoComplete="off"
                  className="min-w-0 flex-1 bg-transparent font-sans text-[14px] text-white placeholder:text-white/40 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={!draft.trim() || busy}
                  aria-label={t("Send")}
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#F8F6F0] text-[#0B1D33] transition hover:bg-white disabled:opacity-40"
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="rtl:-scale-x-100">
                    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </div>
              <p className="mt-2 px-2 text-center font-sans text-[11px] text-white/35">
                {t("Mate can make mistakes and does not give financial advice.")}
              </p>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-label={open ? t("Close chat") : t("Ask Mate")}
        className={cn(
          "fixed bottom-5 end-5 z-[76] flex items-center gap-2.5 rounded-full border border-white/15 bg-[#0B1D33] p-2 sm:pe-5 text-[#F8F6F0] shadow-[0_18px_40px_-12px_rgba(0,0,0,0.6)] transition duration-200 hover:-translate-y-0.5 hover:border-white/30 sm:bottom-6 sm:end-6",
          open && "max-sm:hidden",
        )}
      >
        <MateOrb size={38} />
        <span className="hidden font-sans text-[15px] font-medium sm:inline">{open ? t("Close") : t("Ask Mate")}</span>
      </button>
    </>
  );
}

function MateOrb({ size }: { size: number }) {
  return (
    <span
      aria-hidden="true"
      className="relative grid shrink-0 place-items-center rounded-full font-serif text-[#0B1D33]"
      style={{
        width: size,
        height: size,
        fontSize: size * 0.45,
        background: "radial-gradient(circle at 30% 25%, #FFF4D6 0%, #E8C97A 45%, #3EA88C 100%)",
      }}
    >
      M
      <span className="absolute -bottom-0.5 -end-0.5 h-3 w-3 rounded-full border-2 border-[#0B1D33] bg-mint" />
    </span>
  );
}
