"use client";

import { useEffect, useRef, useState } from "react";
import { History } from "lucide-react";
import { PROFILE, STORY_CHAPTERS } from "@/data/portfolio";

function OdometerDigit({ digit }: { digit: string }) {
  const numeric = Number.parseInt(digit, 10);
  const idx = Number.isNaN(numeric) ? 0 : numeric;
  return (
    <span className="inline-block h-[1em] overflow-hidden align-top leading-none">
      <span
        className="digit-reel-track flex flex-col"
        style={{ transform: `translateY(-${idx * 1}em)` }}
      >
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
          <span key={n} className="block h-[1em] leading-none">
            {n}
          </span>
        ))}
      </span>
    </span>
  );
}

export function StorySection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isDark, setIsDark] = useState(false);
  const chapterRefs = useRef<(HTMLElement | null)[]>([]);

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

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idxAttr = entry.target.getAttribute("data-chapter-index");
            if (idxAttr !== null) {
              setActiveIdx(Number(idxAttr));
            }
          }
        });
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: 0.01 }
    );

    chapterRefs.current.forEach((node) => {
      if (node) obs.observe(node);
    });
    return () => obs.disconnect();
  }, []);

  const current = STORY_CHAPTERS[activeIdx] ?? STORY_CHAPTERS[0];
  const [glowA, glowB] = isDark ? current.glowDark : current.glowLight;
  const progressPct = ((activeIdx + 1) / STORY_CHAPTERS.length) * 100;

  return (
    <section
      id="story"
      className="story-paper relative z-10 overflow-x-clip py-20 sm:py-28"
    >
      {/* Ambient radial edge glows crossfading per active chapter */}
      <div
        aria-hidden="true"
        className="pointer-events-none sticky top-0 h-0 overflow-visible"
      >
        <div
          className="h-[100svh] w-full transition-all duration-[1200ms] ease-out"
          style={{
            background: `radial-gradient(45% 42% at 6% 24%, ${glowA} 0%, transparent 72%), radial-gradient(45% 45% at 94% 76%, ${glowB} 0%, transparent 74%)`,
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[88rem] px-5 sm:px-10 lg:px-16">
        {/* About Me editorial intro */}
        <div className="mb-14 grid grid-cols-1 gap-8 border-b border-border pb-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs tracking-[0.14em] text-muted uppercase">
              • ABOUT ME
            </p>
            <h2 className="mt-2 text-3xl font-bold leading-[1.02] tracking-[-0.03em] sm:text-5xl">
              Connecting software with physical engineering.
            </h2>
          </div>
          <div className="space-y-3.5 text-sm leading-relaxed text-foreground/82 sm:text-[0.98rem] lg:col-span-7">
            {PROFILE.aboutParagraphs.map((para) => (
              <p key={para}>{para}</p>
            ))}
          </div>
        </div>

        {/* Sticky 2-column odometer timeline */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-12">
          {/* Left Sticky Odometer Column */}
          <div className="md:col-span-5">
            <div className="sticky top-[calc(var(--nav-h)+env(safe-area-inset-top))] z-20 -mx-5 border-b border-border bg-[color:var(--story-clock-bg)]/95 px-5 py-3 backdrop-blur-md md:top-[104px] md:mx-0 md:border-b-0 md:bg-transparent md:px-0 md:py-0 md:backdrop-blur-none">
              <p className="hidden font-mono text-xs tracking-[0.14em] text-muted uppercase md:block">
                • MY STORY
              </p>
              <h3 className="text-lg font-bold tracking-[-0.03em] min-[360px]:text-xl md:mt-2 md:text-4xl lg:text-[2.9rem] lg:leading-[0.98]">
                Let&apos;s go back in time.
              </h3>

              {/* Huge rolling odometer year */}
              <div
                aria-live="polite"
                className="mt-1.5 flex items-center gap-0.5 text-[2.6rem] font-bold leading-none tracking-[-0.06em] tabular-nums min-[360px]:text-[3rem] sm:text-[4.6rem] md:mt-6 md:text-[6.2rem] lg:text-[8.2rem]"
              >
                {current.year.split("").map((d, i) => (
                  <OdometerDigit key={i} digit={d} />
                ))}
              </div>

              <p className="mt-2 font-mono text-[11px] tracking-[0.14em] text-muted uppercase md:mt-4">
                {current.period}
              </p>

              <div className="mt-3 flex items-center gap-3 md:mt-6">
                <History
                  className="size-4 text-muted transition-transform duration-700"
                  style={{ transform: `rotate(-${activeIdx * 45}deg)` }}
                />
                <span className="font-mono text-xs tabular-nums text-foreground/80">
                  {String(activeIdx + 1).padStart(2, "0")} /{" "}
                  {String(STORY_CHAPTERS.length).padStart(2, "0")}
                </span>
                <div className="h-[2px] flex-1 max-w-[180px] overflow-hidden rounded-full bg-foreground/12">
                  <div
                    className="h-full rounded-full bg-foreground transition-all duration-500"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Scrolling Rail & Chapters */}
          <div className="relative pl-7 sm:pl-10 md:col-span-7">
            {/* Vertical rail */}
            <div
              aria-hidden="true"
              className="absolute bottom-2 left-2 top-2 w-[2px] bg-foreground/12"
            />
            <div
              aria-hidden="true"
              className="absolute left-2 top-2 w-[2px] bg-foreground/65 transition-all duration-700"
              style={{ height: `${progressPct}%` }}
            />

            <div className="flex flex-col gap-10 md:gap-16">
              {STORY_CHAPTERS.map((chapter, idx) => {
                const active = idx === activeIdx;
                return (
                  <article
                    key={chapter.id}
                    ref={(el) => {
                      chapterRefs.current[idx] = el;
                    }}
                    data-chapter-index={idx}
                    onClick={() => setActiveIdx(idx)}
                    className={`relative cursor-pointer rounded-2xl border border-border bg-card/85 p-5 transition-all duration-500 sm:rounded-3xl sm:p-7 ${
                      active
                        ? "opacity-100 shadow-[0_20px_48px_-28px_rgba(26,24,24,0.28)]"
                        : "opacity-55 hover:opacity-85"
                    }`}
                  >
                    {/* Rail node dot */}
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[25px] top-8 size-3 rounded-full border-2 border-background transition-all duration-500 sm:-left-[37px] ${
                        active && chapter.isNow
                          ? "scale-125 bg-[#7FB069] shadow-[0_0_0_5px_rgba(127,176,105,0.22)]"
                          : active
                            ? "scale-115 bg-foreground"
                            : "bg-foreground/35"
                      }`}
                    />

                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] tracking-[0.12em] text-muted uppercase">
                      <span>{chapter.eyebrow}</span>
                      <span>{chapter.period}</span>
                    </div>

                    <h4 className="mt-2 text-xl font-semibold tracking-[-0.02em] sm:text-2xl">
                      {chapter.title}
                    </h4>
                    <p className="mt-0.5 text-sm font-medium text-foreground/75">
                      {chapter.org}
                      {chapter.location ? ` · ${chapter.location}` : ""}
                    </p>

                    <ul className="mt-4 space-y-2 text-sm leading-relaxed text-foreground/82">
                      {chapter.bullets.map((b) => (
                        <li key={b} className="flex gap-2.5">
                          <span className="mt-2 size-1 shrink-0 rounded-full bg-foreground/45" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {chapter.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-border bg-background/70 px-2.5 py-1 font-mono text-[11px] text-foreground/80"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
