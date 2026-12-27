"use client";

import { useEffect, useState } from "react";
import { PROFILE } from "@/data/portfolio";

const RINGS = Array.from({ length: 10 }, (_, i) => i);

export function FlipCalendar() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % PROFILE.calendarRoles.length);
    }, 3200);
    return () => window.clearInterval(id);
  }, [paused]);

  const role = PROFILE.calendarRoles[index];
  const counter = `${String(index + 1).padStart(2, "0")}/${String(
    PROFILE.calendarRoles.length
  ).padStart(2, "0")}`;

  return (
    <div
      className="cal-scene inline-block max-w-full select-none"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <button
        type="button"
        onClick={() =>
          setIndex((prev) => (prev + 1) % PROFILE.calendarRoles.length)
        }
        aria-label={`Current focus: ${role}. Click to cycle focus areas.`}
        className="cal-body group relative block max-w-full cursor-pointer rounded-2xl text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/50 focus-visible:ring-offset-4 focus-visible:ring-offset-background"
      >
        {/* Metallic spiral binding rings */}
        <div className="pointer-events-none absolute -top-2.5 inset-x-4 z-20 flex justify-between">
          {RINGS.map((ring) => (
            <div key={ring} className="flex flex-col items-center">
              <div className="h-4 w-2 rounded-full border border-[#4a4340]/50 bg-gradient-to-b from-[#d8d3cf] via-[#f4f1ee] to-[#7a716c] shadow-sm" />
              <div className="-mt-1 h-1.5 w-2 rounded-full bg-[#1a1818]/45" />
            </div>
          ))}
        </div>

        {/* Stacked paper deck + dark easel backing */}
        <div className="relative rounded-2xl bg-[#2a2626] p-1 pb-2.5 shadow-[0_20px_36px_-18px_rgba(26,24,24,0.45)]">
          {/* Paper edge layers */}
          <div className="relative rounded-[14px] border border-black/10 bg-[#ebe7e0] pb-1.5 shadow-inner">
            <div className="rounded-[12px] border border-black/5 bg-[#f3f1ec] pb-1">
              {/* Active flipping card leaf */}
              <div
                key={index}
                className="cal-flip-leaf relative flex w-[min(calc(100vw-3.25rem),300px)] flex-col justify-between gap-2 rounded-[11px] bg-gradient-to-b from-[#FDFCF9] to-[#F3F1EC] px-4 pb-3.5 pt-5 min-[360px]:px-5 min-[360px]:pb-4 min-[360px]:pt-6 sm:w-auto sm:min-w-[330px] sm:px-6 sm:pb-5 sm:pt-7"
              >
                <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.14em] text-[#6d625d] uppercase">
                  <span>FOCUS AREA</span>
                  <span className="tabular-nums">{counter}</span>
                </div>
                <span className="text-[1.4rem] font-bold leading-none tracking-[-0.035em] text-[#111010] min-[360px]:text-[1.65rem] sm:text-[2.25rem]">
                  {role}
                </span>
                <div className="mt-1 flex items-center justify-between border-t border-black/8 pt-2 font-mono text-[10px] text-[#7c706a]">
                  <span>Tap to flip</span>
                  <span className="transition-transform group-hover:translate-x-0.5">
                    →
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </button>
    </div>
  );
}
