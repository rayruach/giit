"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";

type ChatMessage = {
  role: "user" | "assistant";
  text: string;
  mode?: "giit" | "ai" | "loading" | "error";
  sources?: { title: string; path: string }[];
};

const suggestions = [
  "What does iResidency offer founders?",
  "Who founded iResidency?",
  "Where are the iResidency hubs?",
  "How do I validate my startup idea?",
];

export function ChatClient() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [draft, setDraft] = useState("");
  const [isSending, setIsSending] = useState(false);
  const messagesRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const container = messagesRef.current;
    if (container) {
      container.scrollTo({ top: container.scrollHeight, behavior: "smooth" });
    }
  }, [messages]);

  async function sendMessage(rawText: string) {
    const text = rawText.trim();
    if (!text || isSending) return;

    const priorMessages = messages
      .filter((message) => message.mode !== "loading" && message.mode !== "error")
      .slice(-10)
      .map((message) => ({ role: message.role, content: message.text }));
    const conversation = [...priorMessages, { role: "user" as const, content: text }].slice(-12);

    setMessages((current) => [
      ...current,
      { role: "user", text },
      { role: "assistant", text: "Looking that up…", mode: "loading" },
    ]);
    setDraft("");
    setIsSending(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: conversation }),
      });
      const result: unknown = await response.json();
      if (!response.ok || typeof result !== "object" || result === null || !("reply" in result) || typeof result.reply !== "string") {
        const errorMessage =
          typeof result === "object" &&
          result !== null &&
          "error" in result &&
          typeof result.error === "string"
            ? result.error
            : "The assistant couldn't reply. Please try again.";
        throw new Error(errorMessage);
      }

      const reply = result.reply;
      const sources =
        "sources" in result && Array.isArray(result.sources)
          ? result.sources.filter(
              (source): source is { title: string; path: string } =>
                typeof source === "object" &&
                source !== null &&
                "title" in source &&
                typeof source.title === "string" &&
                "path" in source &&
                typeof source.path === "string" &&
                source.path.startsWith("/") &&
                !source.path.startsWith("//"),
            )
          : [];
      const mode = "mode" in result && result.mode === "ai" ? "ai" : "giit";
      setMessages((current) => [
        ...current.slice(0, -1),
        { role: "assistant", text: reply, mode, sources },
      ]);
    } catch (error) {
      setMessages((current) => [
        ...current.slice(0, -1),
        {
          role: "assistant",
          text: error instanceof Error ? error.message : "The assistant couldn't reply. Please try again.",
          mode: "error",
        },
      ]);
    } finally {
      setIsSending(false);
      inputRef.current?.focus();
    }
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void sendMessage(draft);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      void sendMessage(draft);
    }
  }

  function startNewChat() {
    if (isSending) return;
    setMessages([]);
    setDraft("");
    inputRef.current?.focus();
  }

  return (
    <main className="ai-chat-page">
      <div className="ai-chat-shell">
        <aside className="ai-chat-sidebar">
          <div className="ai-chat-brand">
            <div className="ai-chat-mark" aria-hidden="true">GI</div>
            <div>
              <p className="ai-chat-eyebrow">iResidency</p>
              <h2>Assistant</h2>
            </div>
          </div>
          <button className="ai-chat-new" type="button" onClick={startNewChat} disabled={isSending}>
            <span aria-hidden="true">＋</span> New conversation
          </button>
          <div className="ai-chat-sidebar-note">
            <h3>What I can help with</h3>
            <p>iResidency programs, locations, funding, classes, hiring, and marketplace details.</p>
            <p>General founder questions get practical AI guidance when available.</p>
          </div>
          <div className="ai-chat-sidebar-footer">
            <Link href="/contact">Contact the iResidency team</Link>
            <span>Conversations are not saved.</span>
          </div>
        </aside>

        <section className="ai-chat-main" aria-label="iResidency assistant conversation">
          <div className="ai-chat-topbar">
            <div>
              <p className="ai-chat-eyebrow">iResidency knowledge + founder guidance</p>
              <h1>How can I help?</h1>
            </div>
            <button className="ai-chat-new mobile" type="button" onClick={startNewChat} disabled={isSending}>
              New chat
            </button>
          </div>

          <div className="ai-chat-messages" ref={messagesRef} aria-live="polite">
            {messages.length === 0 ? (
              <div className="ai-chat-empty">
                <div className="ai-chat-empty-mark" aria-hidden="true">✦</div>
                <h2>Start with a question</h2>
                <p>Ask about iResidency, or get general advice for building your startup.</p>
                <div className="ai-chat-suggestions">
                  {suggestions.map((suggestion) => (
                    <button
                      type="button"
                      key={suggestion}
                      disabled={isSending}
                      onClick={() => void sendMessage(suggestion)}
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              messages.map((message, index) => (
                <article
                  className={`ai-chat-message ${message.role}${message.mode === "error" ? " error" : ""}`}
                  key={`${index}-${message.text}`}
                >
                  <div className={`ai-chat-avatar ${message.role}`} aria-hidden="true">
                    {message.role === "user" ? "You" : "GI"}
                  </div>
                  <div className="ai-chat-message-content">
                    {message.mode && message.mode !== "loading" && (
                      <span className="ai-chat-message-label">
                        {message.mode === "ai" ? "Founder guidance" : message.mode === "error" ? "Notice" : "iResidency site"}
                      </span>
                    )}
                    <p>{message.text}</p>
                    {message.sources && message.sources.length > 0 && (
                      <div className="ai-chat-sources">
                        <span>Related pages</span>
                        {message.sources.map((source) => (
                          <Link href={source.path} key={`${source.path}-${source.title}`}>{source.title}</Link>
                        ))}
                      </div>
                    )}
                  </div>
                </article>
              ))
            )}
          </div>

          <div className="ai-chat-compose">
            <form onSubmit={submit}>
              <textarea
                ref={inputRef}
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask a question about iResidency or your startup…"
                aria-label="Your message"
                rows={1}
                maxLength={2000}
                disabled={isSending}
              />
              <button type="submit" disabled={isSending || !draft.trim()} aria-label="Send message">
                {isSending ? "…" : "Send"}
              </button>
            </form>
            <p>iResidency facts come from published site information. AI guidance can be inaccurate; verify important decisions.</p>
          </div>
        </section>
      </div>
    </main>
  );
}
