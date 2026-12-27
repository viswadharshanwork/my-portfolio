"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Check, Copy, Mail, X } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
}

const TOPICS = [
  "Project Collaboration",
  "AI / ML Discussion",
  "Embedded & IoT Hardware",
  "Web / App Development",
  "General Hello",
];

export function ContactModal({ open, onClose }: ContactModalProps) {
  const [topic, setTopic] = useState(TOPICS[0]);
  const [senderName, setSenderName] = useState("");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `[Portfolio] ${topic}${senderName ? ` — ${senderName}` : ""}`
  )}&body=${encodeURIComponent(
    message || `Hi Viswa,\n\nI'd love to connect about ${topic.toLowerCase()}.\n\nBest,`
  )}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Contact Viswa Dharshan S"
      onClick={onClose}
      className="animate-overlay-in fixed inset-0 z-[75] flex items-end justify-center bg-black/55 p-0 backdrop-blur-sm sm:items-center sm:p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-sheet-in max-h-[92dvh] w-full max-w-[34rem] overflow-y-auto overscroll-contain rounded-t-[1.75rem] border border-border bg-[color:var(--panel)] p-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-foreground shadow-2xl sm:rounded-[2rem] sm:p-8"
      >
        <div
          aria-hidden="true"
          className="mx-auto mb-3 h-1 w-10 rounded-full bg-foreground/20 sm:hidden"
        />
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] tracking-[0.14em] text-muted uppercase">
              • GET IN TOUCH
            </p>
            <h2 className="mt-1 text-2xl font-semibold tracking-[-0.02em] sm:text-3xl">
              Let&apos;s build something.
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close contact dialog"
            className="inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border bg-card text-foreground transition hover:bg-surface sm:size-9"
          >
            <X className="size-4" />
          </button>
        </div>

        {/* Direct Email Copy Row */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-card px-4 py-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <Mail className="size-4 shrink-0 text-muted" />
            <span className="truncate font-mono text-xs sm:text-sm">
              {PROFILE.email}
            </span>
          </div>
          <button
            type="button"
            onClick={copyEmail}
            className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full border border-border bg-background px-3.5 py-1.5 font-mono text-[11px] font-medium transition hover:bg-surface sm:min-h-0 sm:px-3 sm:py-1"
          >
            {copied ? (
              <>
                <Check className="size-3.5 text-[#7FB069]" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="size-3.5" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>

        {/* Topic chips */}
        <div className="mt-5">
          <p className="font-mono text-[11px] tracking-[0.1em] text-muted uppercase">
            What would you like to talk about?
          </p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {TOPICS.map((item) => {
              const active = topic === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setTopic(item)}
                  className={`min-h-[40px] cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition sm:min-h-0 ${
                    active
                      ? "border-foreground bg-primary text-primary-foreground"
                      : "border-border bg-card text-foreground hover:bg-surface"
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>

        {/* Optional draft message */}
        <div className="mt-4 space-y-3">
          <input
            type="text"
            value={senderName}
            onChange={(e) => setSenderName(e.target.value)}
            placeholder="Your name (optional)"
            className="w-full rounded-xl border border-border bg-card px-4 py-3 text-base outline-none transition placeholder:text-muted/70 focus:border-foreground/50 sm:py-2.5 sm:text-sm"
          />
          <textarea
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Short note about your idea, collaboration, or question..."
            className="w-full resize-none rounded-xl border border-border bg-card px-4 py-3 text-base outline-none transition placeholder:text-muted/70 focus:border-foreground/50 sm:py-2.5 sm:text-sm"
          />
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-4 text-xs font-medium text-muted">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[40px] items-center transition hover:text-foreground sm:min-h-0"
            >
              GitHub ↗
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[40px] items-center transition hover:text-foreground sm:min-h-0"
            >
              LinkedIn ↗
            </a>
          </div>

          <a
            href={mailtoHref}
            className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition hover:opacity-90 sm:min-h-0"
          >
            <span>Open email draft</span>
            <ArrowUpRight className="size-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
