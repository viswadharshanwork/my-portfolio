"use client";

import { useEffect, useRef, useState } from "react";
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
  const menuTriggerRef = useRef<HTMLButtonElement | null>(null);
  const closeMenuBtnRef = useRef<HTMLButtonElement | null>(null);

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
    const prevFocus = menuTriggerRef.current;
    closeMenuBtnRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      prevFocus?.focus();
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 pt-[env(safe-area-inset-top)] transition-all duration-300 ${
          stuck
            ? "border-b border-border bg-background/95 backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-[72px] max-w-[88rem] items-center justify-between gap-2 px-4 sm:h-[84px] sm:gap-3 sm:pl-10 sm:pr-28 lg:pl-16 lg:pr-28">
          <div className="flex min-w-0 items-center gap-2">
            {/* Desktop nav links / subpage back link */}
            {variant === "subpage" ? (
              <Link
                href="/#disciplines"
                className="inline-flex min-h-[42px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-[color:var(--chip-line)] bg-[color:var(--chip-bg)] px-3 text-xs font-medium text-foreground backdrop-blur-sm transition hover:bg-surface sm:gap-2 sm:px-4 sm:py-2 sm:text-sm"
              >
                <span aria-hidden="true">←</span>
                <span className="sm:hidden">Back</span>
                <span className="hidden sm:inline">Back to doors</span>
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
              ref={menuTriggerRef}
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              className={`inline-flex size-[42px] shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full border border-[color:var(--chip-line)] bg-[color:var(--chip-bg)] text-xs font-medium tracking-[0.14em] text-foreground uppercase backdrop-blur-sm transition hover:bg-surface sm:h-10 sm:w-auto sm:px-3.5 ${
                variant === "subpage" ? "" : "xl:hidden"
              }`}
            >
              <Menu className="size-4" />
              <span className="hidden sm:inline">Menu</span>
            </button>
          </div>

          {/* Right Local Time Chip + mobile theme toggle */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <div className="flex min-h-[40px] items-center gap-1.5 whitespace-nowrap rounded-full border border-[color:var(--chip-line)] bg-[color:var(--chip-bg)] px-2.5 py-2 font-mono text-[11px] tracking-[0.04em] text-foreground/85 backdrop-blur-sm sm:gap-2 sm:px-4 sm:text-xs">
              <span
                className="size-1.5 shrink-0 rounded-full bg-[#7FB069] animate-status-pulse"
                aria-hidden="true"
              />
              <span className="hidden text-muted sm:inline">IST ·</span>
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
              className="inline-flex size-[42px] shrink-0 cursor-pointer items-center justify-center rounded-full border border-[color:var(--chip-line)] bg-[color:var(--chip-bg)] text-foreground backdrop-blur-sm transition hover:bg-surface sm:hidden"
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
          className="animate-overlay-in fixed inset-0 z-[70] flex flex-col justify-between overflow-y-auto overscroll-contain bg-[#1A1818] px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-[max(1.25rem,env(safe-area-inset-top))] text-[#E8E4E0] sm:px-12 sm:py-8"
        >
          <div className="flex items-center justify-between gap-3">
            <Link
              href="/#home"
              onClick={() => setMenuOpen(false)}
              className="inline-flex min-h-[44px] items-center gap-2.5 text-lg font-semibold tracking-tight"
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
              ref={closeMenuBtnRef}
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-[#E8E4E0]/25 px-4 text-xs font-medium tracking-[0.14em] uppercase transition hover:bg-[#E8E4E0]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8E4E0]/50"
            >
              <X className="size-4" />
              <span>Close</span>
            </button>
          </div>

          <nav className="my-6 flex flex-col gap-1 sm:my-auto sm:gap-4" aria-label="Full navigation">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="group flex min-h-[48px] items-baseline gap-4 border-b border-[#E8E4E0]/10 py-2.5 transition hover:border-[#E8E4E0]/35 focus-visible:outline-none focus-visible:border-[#E8E4E0] sm:gap-6 sm:pb-3 sm:pt-0"
              >
                <span className="font-mono text-xs text-[#E8E4E0]/45 tabular-nums sm:text-sm">
                  {item.num}
                </span>
                <span className="text-[1.75rem] font-semibold tracking-[-0.03em] transition group-hover:translate-x-2 sm:text-5xl">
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
              className="group flex min-h-[48px] cursor-pointer items-baseline gap-4 border-b border-[#E8E4E0]/10 py-2.5 text-left transition hover:border-[#E8E4E0]/35 focus-visible:outline-none focus-visible:border-[#E8E4E0] sm:gap-6 sm:pb-3 sm:pt-0"
            >
              <span className="font-mono text-xs text-[#E8E4E0]/45 tabular-nums sm:text-sm">
                07
              </span>
              <span className="text-[1.75rem] font-semibold tracking-[-0.03em] transition group-hover:translate-x-2 sm:text-5xl">
                Contact
              </span>
            </button>
          </nav>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E8E4E0]/12 pt-4 sm:pt-5">
            <span className="font-mono text-[11px] tracking-[0.1em] text-[#E8E4E0]/55 uppercase sm:text-xs">
              LOCAL TIME (IST) — {clock ? clock.time.toUpperCase() : "—"}
            </span>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenContact();
              }}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full bg-[#E8E4E0] px-5 py-2.5 text-sm font-medium text-[#1A1818] transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8E4E0]/50"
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
