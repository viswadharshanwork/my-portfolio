"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { DISCIPLINES, type DisciplineId } from "@/data/portfolio";

interface DoorsSectionProps {
  onSelectDiscipline: (id: DisciplineId) => void;
}

export function DoorsSection({ onSelectDiscipline }: DoorsSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const scrollRafRef = useRef<number>(0);
  const [revealed, setRevealed] = useState(false);
  const [hoveredId, setHoveredId] = useState<DisciplineId | null>(null);
  const [mobileActiveIdx, setMobileActiveIdx] = useState(0);
  const [mobileOpenId, setMobileOpenId] = useState<DisciplineId | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setRevealed(true);
        }
      },
      { threshold: 0.18 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const activeDiscipline =
    DISCIPLINES.find((d) => d.id === hoveredId) ??
    DISCIPLINES[mobileActiveIdx] ??
    DISCIPLINES[0];

  const handleDoorClick = (id: DisciplineId) => {
    onSelectDiscipline(id);
    const target = document.getElementById("projects");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const scrollToMobileDoor = (idx: number) => {
    const track = carouselRef.current;
    const slide = slideRefs.current[idx];
    setMobileActiveIdx(idx);
    setMobileOpenId(null);
    if (!track || !slide) return;
    const targetLeft =
      slide.offsetLeft - (track.clientWidth - slide.offsetWidth) / 2;
    track.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: "smooth",
    });
  };

  const handleMobileCarouselScroll = () => {
    if (scrollRafRef.current) return;
    scrollRafRef.current = window.requestAnimationFrame(() => {
      scrollRafRef.current = 0;
      const track = carouselRef.current;
      if (!track) return;
      const center = track.scrollLeft + track.clientWidth / 2;
      let closestIdx = 0;
      let minDist = Number.POSITIVE_INFINITY;
      slideRefs.current.forEach((slide, idx) => {
        if (!slide) return;
        const slideCenter = slide.offsetLeft + slide.offsetWidth / 2;
        const dist = Math.abs(slideCenter - center);
        if (dist < minDist) {
          minDist = dist;
          closestIdx = idx;
        }
      });
      setMobileActiveIdx(closestIdx);
    });
  };

  useEffect(() => {
    return () => {
      if (scrollRafRef.current) window.cancelAnimationFrame(scrollRafRef.current);
    };
  }, []);

  return (
    <section
      id="disciplines"
      ref={sectionRef}
      className="doors-wall relative z-10 -mt-8 overflow-x-clip pb-16 pt-24 sm:pt-28 lg:pb-0"
    >
      <div className="mx-auto max-w-[88rem] px-5 sm:px-10 lg:px-16">
        {/* Heading with wall wipe reveal */}
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs tracking-[0.14em] text-muted uppercase">
              • EXPLORE BY DISCIPLINE
            </p>
            <h2
              className={`paint-wipe mt-2 max-w-[16ch] text-[2.2rem] font-bold leading-[0.95] tracking-[-0.03em] text-foreground sm:text-[3.25rem] lg:text-[4.4rem] ${
                revealed ? "is-visible" : ""
              }`}
            >
              Magic happens behind the doors
            </h2>
          </div>

          <p className="max-w-[34ch] text-sm leading-relaxed text-muted">
            Hover a door to peek inside, or click any room to jump straight into
            its projects. Five disciplines, seventeen engineering builds.
          </p>
        </div>

        {/* Active Discipline Info Bar (Desktop hover + Mobile active) */}
        <div className="mt-8 grid grid-cols-1 gap-6 rounded-2xl border border-foreground/10 bg-background/55 p-5 backdrop-blur-sm md:grid-cols-12 md:items-center lg:mt-10">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <span
                className="size-2.5 rounded-full"
                style={{ backgroundColor: activeDiscipline.doorColor }}
              />
              <span className="font-mono text-[11px] tracking-[0.14em] text-muted uppercase">
                {activeDiscipline.subtitle}
              </span>
            </div>
            <h3 className="mt-1.5 text-2xl font-semibold tracking-[-0.02em]">
              {activeDiscipline.doorLabel}
            </h3>
            <p className="mt-1 text-sm text-muted">
              {activeDiscipline.tagline}
            </p>
          </div>

          <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 md:col-span-5">
            {activeDiscipline.highlights.map((h) => (
              <li
                key={h}
                className="flex items-start gap-2 text-xs leading-relaxed text-foreground/85"
              >
                <span className="mt-0.5 inline-flex size-4 shrink-0 items-center justify-center rounded-full border border-foreground/20 bg-card">
                  <Check className="size-2.5" />
                </span>
                <span>{h}</span>
              </li>
            ))}
          </ul>

          <div className="flex items-center md:col-span-2 md:justify-end">
            <Link
              href={`/projects/${activeDiscipline.id}`}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-foreground/20 bg-card px-4 py-2 text-xs font-medium text-foreground transition hover:bg-primary hover:text-primary-foreground sm:min-h-0"
            >
              <span>Open room</span>
              <ArrowRight className="size-3.5" />
            </Link>
          </div>
        </div>

        {/* Desktop 5-door architectural wall */}
        <div
          className="mt-10 hidden grid-cols-5 items-end gap-5 lg:grid xl:gap-8"
          onMouseLeave={() => setHoveredId(null)}
        >
          {DISCIPLINES.map((discipline, idx) => {
            const isDimmed = hoveredId !== null && hoveredId !== discipline.id;
            const isOpen = hoveredId === discipline.id;

            return (
              <button
                key={discipline.id}
                type="button"
                onMouseEnter={() => setHoveredId(discipline.id)}
                onFocus={() => setHoveredId(discipline.id)}
                onClick={() => handleDoorClick(discipline.id)}
                aria-label={`Explore ${discipline.doorLabel} (${discipline.projectIds.length} projects)`}
                className={`door-unit group relative block w-full cursor-pointer text-left transition-all duration-500 focus-visible:outline-none ${
                  isOpen ? "is-open" : ""
                } ${isDimmed ? "opacity-35 saturate-[0.35]" : "opacity-100"}`}
                style={{
                  transform:
                    discipline.secret && !revealed
                      ? "translateX(20px)"
                      : "translateX(0)",
                }}
              >
                <div className="door-casing aspect-[1/1.85] w-full">
                  <div className="door-frame-interior h-full w-full">
                    {/* Room glow label visible when door swings open */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center px-3 text-center">
                      <span className="font-mono text-[10px] tracking-[0.16em] text-foreground/65 uppercase">
                        {discipline.projectIds.length}{" "}
                        {discipline.projectIds.length === 1
                          ? "project"
                          : "projects"}
                      </span>
                      <span className="mt-1 text-xs font-semibold text-foreground/85">
                        Enter →
                      </span>
                    </div>

                    {/* Fluted 3D door leaf */}
                    <div
                      className="door-leaf"
                      style={{
                        backgroundColor: isOpen
                          ? discipline.doorDark
                          : discipline.doorColor,
                      }}
                    >
                      {/* Brass Nameplate */}
                      <div className="mx-auto mt-[32%] w-[78%] rounded-[4px] border border-[#D6B26E]/65 bg-gradient-to-br from-[#2B241E]/65 via-[#1E1915]/55 to-[#2B241E]/75 px-2 py-2.5 text-center shadow-inner">
                        <div className="flex justify-between px-0.5 opacity-60">
                          <span className="size-1 rounded-full bg-[#D6B26E]" />
                          <span className="size-1 rounded-full bg-[#D6B26E]" />
                        </div>
                        <p className="mt-0.5 font-mono text-[9px] tracking-[0.16em] text-[#E8D5AA]/85 uppercase">
                          0{idx + 1}
                        </p>
                        <p className="mt-0.5 text-[11px] font-semibold leading-tight tracking-tight text-[#F6ECDA] xl:text-xs">
                          {discipline.doorLabel}
                        </p>
                      </div>

                      {/* Brass rose & lever handle */}
                      <div className="absolute right-[13%] top-[59%] flex flex-col items-center gap-2">
                        <div className="relative flex size-6 items-center justify-center rounded-full border border-[#E5C98B]/60 bg-gradient-to-br from-[#E2C27D] to-[#98753C] shadow-md">
                          <div className="door-handle-lever absolute right-2 h-1.5 w-7 rounded-full bg-gradient-to-b from-[#F0D59B] to-[#9D783B] shadow" />
                        </div>
                        {/* Keyhole escutcheon */}
                        <div className="h-3.5 w-2.5 rounded-full border border-[#E2C27D]/45 bg-[#2A2018]/75" />
                      </div>

                      {/* Subtle floating prompt pill on hover */}
                      {isOpen && (
                        <span className="absolute bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#1A1818]/90 px-3 py-1 font-mono text-[9px] tracking-[0.12em] text-[#E8E4E0] uppercase shadow-lg">
                          Click to enter
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <div className="door-sill-glow" />
              </button>
            );
          })}
        </div>

        {/* Mobile / Tablet horizontal scroll carousel */}
        <div className="mt-8 lg:hidden">
          <p className="mb-3 font-mono text-[11px] tracking-[0.1em] text-muted uppercase">
            Swipe to browse · Tap a door to peek, tap again to filter
          </p>
          <div
            ref={carouselRef}
            onScroll={handleMobileCarouselScroll}
            className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:-mx-10 sm:px-10"
          >
            {DISCIPLINES.map((discipline, idx) => {
              const isOpen = mobileOpenId === discipline.id;
              return (
                <div
                  key={discipline.id}
                  ref={(el) => {
                    slideRefs.current[idx] = el;
                  }}
                  className="w-[62vw] max-w-[220px] shrink-0 snap-center sm:w-[230px] sm:max-w-[230px]"
                >
                  <button
                    type="button"
                    aria-label={`${discipline.doorLabel} (${discipline.projectIds.length} projects). ${
                      isOpen ? "Tap again to view projects." : "Tap to peek inside."
                    }`}
                    onClick={() => {
                      if (mobileActiveIdx !== idx) {
                        scrollToMobileDoor(idx);
                        setMobileOpenId(discipline.id);
                      } else if (!isOpen) {
                        setMobileOpenId(discipline.id);
                      } else {
                        handleDoorClick(discipline.id);
                      }
                    }}
                    className={`door-unit block w-full cursor-pointer text-left focus-visible:outline-none ${
                      isOpen ? "is-open" : ""
                    }`}
                  >
                    <div className="door-casing aspect-[1/1.75] w-full sm:aspect-[1/1.8]">
                      <div className="door-frame-interior h-full w-full">
                        {/* Room glow visible when tapped open */}
                        <div className="absolute inset-0 flex flex-col items-center justify-center px-3 text-center">
                          <span className="font-mono text-[10px] tracking-[0.16em] text-foreground/70 uppercase">
                            {discipline.projectIds.length}{" "}
                            {discipline.projectIds.length === 1
                              ? "project"
                              : "projects"}
                          </span>
                          <span className="mt-1 text-xs font-semibold text-foreground/90">
                            Tap to enter →
                          </span>
                        </div>

                        <div
                          className="door-leaf"
                          style={{
                            backgroundColor: isOpen
                              ? discipline.doorDark
                              : discipline.doorColor,
                          }}
                        >
                          <div className="mx-auto mt-[30%] w-[78%] rounded-[4px] border border-[#D6B26E]/65 bg-[#1E1915]/60 px-2 py-2.5 text-center">
                            <p className="font-mono text-[9px] tracking-[0.14em] text-[#E8D5AA]/85 uppercase">
                              0{idx + 1} · {discipline.projectIds.length}{" "}
                              {discipline.projectIds.length === 1
                                ? "build"
                                : "builds"}
                            </p>
                            <p className="mt-0.5 text-xs font-semibold leading-tight text-[#F6ECDA]">
                              {discipline.doorLabel}
                            </p>
                          </div>
                          <div className="absolute right-[13%] top-[60%] flex size-5 items-center justify-center rounded-full bg-gradient-to-br from-[#E2C27D] to-[#98753C]">
                            <div className="door-handle-lever absolute right-2 h-1.5 w-6 rounded-full bg-[#E5C682]" />
                          </div>
                          {isOpen && (
                            <span className="absolute bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#1A1818]/92 px-3 py-1 font-mono text-[9px] tracking-[0.1em] text-[#E8E4E0] uppercase shadow-lg">
                              Tap again to view
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </button>
                </div>
              );
            })}
          </div>

          {/* Pagination dots with 44px touch targets */}
          <div className="mt-1 flex items-center justify-center gap-0.5">
            {DISCIPLINES.map((discipline, idx) => (
              <button
                key={discipline.id}
                type="button"
                aria-label={`Select ${discipline.doorLabel}`}
                aria-current={mobileActiveIdx === idx ? "true" : undefined}
                onClick={() => scrollToMobileDoor(idx)}
                className="inline-flex min-h-[44px] min-w-[36px] cursor-pointer items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/40"
              >
                <span
                  className={`block h-1.5 rounded-full transition-all duration-300 ${
                    mobileActiveIdx === idx
                      ? "w-6 bg-foreground"
                      : "w-1.5 bg-foreground/30"
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Moulded baseboard ledge */}
      <div className="doors-baseboard mt-8 h-6 w-full lg:mt-0" aria-hidden="true" />
    </section>
  );
}
