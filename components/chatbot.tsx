"use client";

import { useEffect, useRef, useState } from "react";

type Msg = { role: "user" | "assistant"; content: string };

const HELLO: Msg = {
  role: "assistant",
  content: "Hi, I'm Rahul's assistant. Ask me about his projects, skills, experience, or how to hire him.",
};

const SUGGESTIONS = ["What has Rahul built?", "What is his tech stack?", "Where has he worked?", "How can I hire him?"];

// Renders **bold** and keeps line breaks; everything else stays plain text.
function Text({ s }: { s: string }) {
  return (
    <>
      {s.split("\n").map((line, i) => (
        <span key={i} className="block">
          {line.split(/(\*\*.+?\*\*)/g).map((part, j) =>
            part.startsWith("**") && part.endsWith("**") ? <strong key={j}>{part.slice(2, -2)}</strong> : part
          )}
        </span>
      ))}
    </>
  );
}

export function ChatBot() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([HELLO]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const end = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) end.current?.scrollIntoView({ block: "end" });
  }, [open, msgs, busy]);

  async function send(text: string) {
    text = text.trim();
    if (!text || busy) return;
    const next = [...msgs, { role: "user", content: text } as Msg];
    setMsgs(next);
    setInput("");
    setBusy(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next.filter((m) => m !== HELLO) }),
      });
      const data = await res.json();
      setMsgs([...next, { role: "assistant", content: data.reply || "Sorry, something went wrong. Email rahulbiswasaiub@gmail.com." }]);
    } catch {
      setMsgs([...next, { role: "assistant", content: "I couldn't connect. Please email rahulbiswasaiub@gmail.com." }]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 sm:bottom-6 sm:right-6">
      {open && (
        <div
          role="dialog"
          aria-label="Ask about Rahul"
          className="mb-3 flex h-[min(32rem,75vh)] w-[min(24rem,calc(100vw-2rem))] flex-col border border-ink bg-paper shadow-[6px_6px_0_var(--ink)]"
        >
          <div className="flex items-center justify-between border-b border-line px-4 py-3">
            <div>
              <p className="font-display text-2xl leading-none">Ask about Rahul</p>
              <p className="label mt-1">AI assistant</p>
            </div>
            <div className="flex gap-4">
              <button onClick={() => setMsgs([HELLO])} className="label cursor-pointer hover:text-accent" aria-label="Clear chat">Clear</button>
              <button onClick={() => setOpen(false)} className="label cursor-pointer hover:text-accent" aria-label="Close chat">Close ✕</button>
            </div>
          </div>

          <div className="flex-1 space-y-4 overflow-y-auto px-4 py-4 text-sm leading-relaxed">
            {msgs.map((m, i) => (
              <div key={i} className={m.role === "user" ? "text-right" : ""}>
                <p className="label mb-1">{m.role === "user" ? "You" : "Assistant"}</p>
                <div className={m.role === "user" ? "inline-block max-w-[85%] bg-ink px-3 py-2 text-left text-paper" : "max-w-[92%]"}>
                  <Text s={m.content} />
                </div>
              </div>
            ))}
            {busy && <p className="label">Thinking…</p>}
            {msgs.length === 1 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {SUGGESTIONS.map((s) => (
                  <button key={s} onClick={() => send(s)} className="cursor-pointer border border-line px-2 py-1 text-left text-xs transition-colors hover:border-accent hover:text-accent">
                    {s}
                  </button>
                ))}
              </div>
            )}
            <div ref={end} />
          </div>

          <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="flex border-t border-line">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              maxLength={500}
              placeholder="Type a question…"
              aria-label="Your question"
              className="min-w-0 flex-1 bg-transparent px-4 py-3 text-sm outline-none placeholder:text-mute"
            />
            <button type="submit" disabled={busy || !input.trim()} className="label cursor-pointer px-4 hover:text-accent disabled:opacity-40">
              Send →
            </button>
          </form>
        </div>
      )}
      <div className="flex justify-end">
        <button
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          className="label cursor-pointer border border-ink bg-paper px-4 py-3 text-ink shadow-[4px_4px_0_var(--ink)] transition-transform hover:-translate-y-0.5 hover:text-accent"
        >
          {open ? "Hide chat" : "Ask AI ✦"}
        </button>
      </div>
    </div>
  );
}
