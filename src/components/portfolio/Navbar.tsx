"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

interface NavbarProps {
  onOpenContact: () => void;
  variant?: "home" | "subpage";
}

const NAV_ITEMS = [
  { num: "01", label: "Home", href: "/#home" },
  { num: "02", label: "Disciplines", href: "/#disciplines" },
  { num: "03", label: "Projects", href: "/#projects" },
  { num: "04", label: "My Story", href: "/#story" },
  { num: "05", label: "Skills", href: "/#skills" },
  { num: "06", label: "Credentials", href: "/#credentials" },
];

function formatIST(now: Date): { time: string; date: string } {
  const time = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  })
    .format(now)
    .replace(" ", "")
    .toLowerCase();

  const date = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(now);

  return { time, date };
}

export function Navbar({ onOpenContact, variant = "home" }: NavbarProps) {
  const [stuck, setStuck] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [clock, setClock] = useState<{ time: string; date: string } | null>(null);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const sync = () =>
      setIsDark(document.documentElement.getAttribute("data-mode") === "dark");
    sync();
    const obs = new MutationObserver(sync);
    obs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-mode"],
    });
    return () => obs.disconnect();
  }, []);

  const toggleMobileTheme = () => {
    const current = document.documentElement.getAttribute("data-mode") === "dark";
    const next = current ? "light" : "dark";
    document.documentElement.setAttribute("data-mode", next);
    try {
      localStorage.setItem("vd-theme", next);
    } catch {
      // Ignore storage restrictions
    }
    setIsDark(next === "dark");
  };

  useEffect(() => {
    const tick = () => setClock(formatIST(new Date()));
    tick();
    const id = window.setInterval(tick, 30_000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          stuck
            ? "border-b border-border bg-background/95 backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-[74px] max-w-[88rem] items-center justify-between gap-3 px-4 sm:h-[84px] sm:pl-10 sm:pr-28 lg:pl-16 lg:pr-28">
          {/* Desktop nav links */}
          {variant === "subpage" ? (
            <Link
              href="/#disciplines"
              className="inline-flex items-center gap-2 rounded-full border border-[color:var(--chip-line)] bg-[color:var(--chip-bg)] px-4 py-2 text-sm font-medium text-foreground backdrop-blur-sm transition hover:bg-surface"
            >
              <span aria-hidden="true">←</span>
              <span>Back to doors</span>
            </Link>
          ) : (
            <nav
              aria-label="Primary navigation"
              className="hidden items-center gap-6 xl:flex"
            >
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-[0.95rem] font-medium text-foreground/80 transition-colors hover:text-foreground"
                >
                  {item.label}
                </a>
              ))}
              <button
                type="button"
                onClick={onOpenContact}
                className="cursor-pointer text-[0.95rem] font-medium text-foreground/80 transition-colors hover:text-foreground"
              >
                Contact
              </button>
            </nav>
          )}

          {/* Mobile / Tablet Menu pill (<1200px) */}
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation menu"
            className={`inline-flex h-10 items-center gap-2 rounded-full border border-[color:var(--chip-line)] bg-[color:var(--chip-bg)] px-3.5 text-xs font-medium tracking-[0.14em] text-foreground uppercase backdrop-blur-sm transition hover:bg-surface ${
              variant === "subpage" ? "" : "xl:hidden"
            }`}
          >
            <Menu className="size-4" />
            <span className="hidden sm:inline">Menu</span>
          </button>

          {/* Right Local Time Chip + mobile theme toggle */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-2 rounded-full border border-[color:var(--chip-line)] bg-[color:var(--chip-bg)] px-3.5 py-2 font-mono text-[11px] tracking-[0.04em] text-foreground/85 backdrop-blur-sm sm:px-4 sm:text-xs">
              <span
                className="size-1.5 rounded-full bg-[#7FB069] animate-status-pulse"
                aria-hidden="true"
              />
              <span className="hidden sm:inline text-muted">IST ·</span>
              <span className="tabular-nums">{clock ? clock.time : "—"}</span>
              {clock && (
                <span className="hidden text-muted md:inline">
                  · {clock.date}
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={toggleMobileTheme}
              title={isDark ? "Switch to light mode" : "Switch to dark mode"}
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
              className="inline-flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[color:var(--chip-line)] bg-[color:var(--chip-bg)] text-foreground backdrop-blur-sm transition hover:bg-surface sm:hidden"
            >
              {isDark ? <Sun className="size-4" /> : <Moon className="size-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen dark navigation overlay */}
      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Navigation Menu"
          className="fixed inset-0 z-[70] flex flex-col justify-between bg-[#1A1818] px-6 py-6 text-[#E8E4E0] sm:px-12 sm:py-8"
        >
          <div className="flex items-center justify-between">
            <Link
              href="/#home"
              onClick={() => setMenuOpen(false)}
              className="inline-flex items-center gap-2.5 text-lg font-semibold tracking-tight"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
                className="text-[#D6B26E]"
              >
                <path d="M12 0L14.9 9.1L24 12L14.9 14.9L12 24L9.1 14.9L0 12L9.1 9.1L12 0Z" />
              </svg>
              <span>{PROFILE.firstName}</span>
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex h-10 items-center gap-2 rounded-full border border-[#E8E4E0]/25 px-4 text-xs font-medium tracking-[0.14em] uppercase transition hover:bg-[#E8E4E0]/10"
            >
              <X className="size-4" />
              <span>Close</span>
            </button>
          </div>

          <nav className="my-auto flex flex-col gap-3 sm:gap-4" aria-label="Full navigation">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="group flex items-baseline gap-4 border-b border-[#E8E4E0]/10 pb-2.5 transition hover:border-[#E8E4E0]/35 sm:gap-6 sm:pb-3"
              >
                <span className="font-mono text-xs text-[#E8E4E0]/45 tabular-nums sm:text-sm">
                  {item.num}
                </span>
                <span className="text-3xl font-semibold tracking-[-0.03em] transition group-hover:translate-x-2 sm:text-5xl">
                  {item.label}
                </span>
              </Link>
            ))}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenContact();
              }}
              className="group flex cursor-pointer items-baseline gap-4 border-b border-[#E8E4E0]/10 pb-2.5 text-left transition hover:border-[#E8E4E0]/35 sm:gap-6 sm:pb-3"
            >
              <span className="font-mono text-xs text-[#E8E4E0]/45 tabular-nums sm:text-sm">
                07
              </span>
              <span className="text-3xl font-semibold tracking-[-0.03em] transition group-hover:translate-x-2 sm:text-5xl">
                Contact
              </span>
            </button>
          </nav>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E8E4E0]/12 pt-5">
            <span className="font-mono text-xs tracking-[0.1em] text-[#E8E4E0]/55 uppercase">
              LOCAL TIME (IST) — {clock ? clock.time.toUpperCase() : "—"}
            </span>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenContact();
              }}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#E8E4E0] px-5 py-2.5 text-sm font-medium text-[#1A1818] transition hover:opacity-90"
            >
              <span>Get in touch</span>
              <ArrowUpRight className="size-4" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
