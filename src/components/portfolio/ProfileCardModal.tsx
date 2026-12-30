"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { RotateCw, X } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

interface ProfileCardModalProps {
  open: boolean;
  onClose: () => void;
}

export function ProfileCardModal({ open, onClose }: ProfileCardModalProps) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 50 });
  const [flipped, setFlipped] = useState(false);

  const handleClose = useCallback(() => {
    setFlipped(false);
    setTilt({ rx: 0, ry: 0, mx: 50, my: 50 });
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, handleClose]);

  if (!open) return null;

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 18,
      ry: (px - 0.5) * 20,
      mx: px * 100,
      my: py * 100,
    });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Viswa Dharshan S Engineering Profile Card"
      className="animate-overlay-in fixed inset-0 z-[80] flex flex-col items-center justify-center overflow-y-auto overscroll-contain bg-[#090808]/92 px-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-[max(3.75rem,env(safe-area-inset-top))] backdrop-blur-md sm:py-8"
      onClick={handleClose}
    >
      <button
        type="button"
        onClick={handleClose}
        aria-label="Close profile card"
        className="fixed right-4 top-[max(1rem,env(safe-area-inset-top))] z-10 inline-flex size-11 cursor-pointer items-center justify-center rounded-full border border-[#E8E4E0]/25 bg-[#1A1818]/85 text-[#E8E4E0] transition hover:bg-[#E8E4E0]/15 sm:right-5 sm:top-5 sm:size-10"
      >
        <X className="size-4" />
      </button>

      <div
        className="perspective-[1200px]"
        onClick={(e) => {
          e.stopPropagation();
          if (window.matchMedia("(pointer: coarse)").matches) {
            setFlipped((f) => !f);
          }
        }}
        onPointerMove={handleMove}
        onPointerLeave={() => setTilt({ rx: 0, ry: 0, mx: 50, my: 50 })}
        onDoubleClick={() => setFlipped((f) => !f)}
      >
        <div
          className="relative h-[min(calc(100dvh-10.5rem),470px)] min-h-[400px] w-[min(calc(100vw-2rem),340px)] cursor-pointer transition-transform duration-300 ease-out sm:h-[510px] sm:w-[360px]"
          style={{
            transformStyle: "preserve-3d",
            transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry + (flipped ? 180 : 0)}deg)`,
          }}
        >
          {/* Front face */}
          <div
            className="absolute inset-0 overflow-hidden rounded-[26px] border border-[#D6B26E]/55 bg-gradient-to-br from-[#2B2226] via-[#1C181A] to-[#121011] p-5 text-[#E8E4E0] shadow-[0_32px_70px_rgba(0,0,0,0.65)]"
            style={{ backfaceVisibility: "hidden" }}
          >
            <div
              className="holo-sheen pointer-events-none absolute inset-0 opacity-70"
              style={
                {
                  "--mx": `${tilt.mx}%`,
                  "--my": `${tilt.my}%`,
                } as React.CSSProperties
              }
            />
            <div className="relative z-10 flex h-full flex-col justify-between rounded-[18px] border border-[#D6B26E]/35 p-4">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.2em] text-[#D6B26E] uppercase">
                    ENGINEER PASS · 2025–2029
                  </p>
                  <h3 className="mt-1 text-2xl font-bold tracking-tight">
                    {PROFILE.name}
                  </h3>
                </div>
                <span className="rounded-full border border-[#D6B26E]/45 px-2.5 py-1 font-mono text-[10px] text-[#D6B26E]">
                  VIT
                </span>
              </div>

              <div className="relative my-2.5 h-36 overflow-hidden rounded-2xl border border-[#E8E4E0]/12 bg-[#161414] min-[360px]:my-3 min-[360px]:h-44">
                <Image
                  src="/images/portfolio/viswa-hero.jpg"
                  alt="Portrait of Viswa Dharshan S"
                  fill
                  sizes="320px"
                  className="object-cover object-[center_45%] opacity-95"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#121011]/80 via-transparent to-transparent" />
                <p className="absolute bottom-2.5 left-3 font-mono text-[10px] tracking-[0.14em] text-[#E8E4E0]/85 uppercase">
                  INTELLIGENT SYSTEMS BUILDER
                </p>
              </div>

              <div className="space-y-2.5 font-mono text-xs">
                <div className="flex items-center justify-between border-b border-[#E8E4E0]/10 pb-1.5">
                  <span className="text-[#E8E4E0]/55">Focus</span>
                  <span className="text-right">AI · Embedded · Robotics</span>
                </div>
                <div className="flex items-center justify-between border-b border-[#E8E4E0]/10 pb-1.5">
                  <span className="text-[#E8E4E0]/55">Campus</span>
                  <span>VIT Chennai</span>
                </div>
                <div className="flex items-center justify-between border-b border-[#E8E4E0]/10 pb-1.5">
                  <span className="text-[#E8E4E0]/55">Based</span>
                  <span>Tamil Nadu, India</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#E8E4E0]/55">Languages</span>
                  <span>English · German (A1)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Back face */}
          <div
            className="absolute inset-0 overflow-hidden rounded-[26px] border border-[#D6B26E]/55 bg-gradient-to-br from-[#1C181A] via-[#262022] to-[#110F10] p-6 text-[#E8E4E0] shadow-[0_32px_70px_rgba(0,0,0,0.65)]"
            style={{
              backfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
            }}
          >
            <div className="flex h-full flex-col justify-between overflow-y-auto rounded-[18px] border border-[#D6B26E]/35 p-4 sm:p-5">
              <div>
                <p className="font-mono text-[10px] tracking-[0.2em] text-[#D6B26E] uppercase">
                  CORE INTERESTS
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {PROFILE.interests.map((interest) => (
                    <span
                      key={interest}
                      className="rounded-full border border-[#E8E4E0]/15 bg-[#E8E4E0]/6 px-2.5 py-1 text-[11px] text-[#E8E4E0]/88"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-3 border-t border-[#E8E4E0]/12 pt-4">
                <p className="text-xs leading-relaxed text-[#E8E4E0]/75">
                  Open to technical discussions, student collaborations, and
                  hands-on engineering projects bridging hardware and AI.
                </p>
                <div className="flex flex-wrap gap-2 font-mono text-[11px]">
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-[#D6B26E]/45 px-3 py-1 text-[#D6B26E] hover:bg-[#D6B26E]/10"
                  >
                    GitHub ↗
                  </a>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-[#E8E4E0]/25 px-3 py-1 text-[#E8E4E0] hover:bg-[#E8E4E0]/10"
                  >
                    LinkedIn ↗
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        className="mt-5 flex flex-wrap items-center justify-center gap-3 sm:mt-6 sm:gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        <span className="font-mono text-[10px] tracking-[0.12em] text-[#E8E4E0]/60 uppercase sm:hidden">
          Tap card or button to flip
        </span>
        <span className="hidden font-mono text-[11px] tracking-[0.14em] text-[#E8E4E0]/60 uppercase sm:inline">
          Hover to tilt · Double-click to flip
        </span>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setFlipped((f) => !f);
          }}
          className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border border-[#E8E4E0]/25 bg-[#E8E4E0]/10 px-4 py-2 font-mono text-xs text-[#E8E4E0] transition hover:bg-[#E8E4E0]/20 sm:min-h-0 sm:px-3.5 sm:py-1.5 sm:text-[11px]"
        >
          <RotateCw className="size-3.5" />
          Flip
        </button>
      </div>
    </div>
  );
}
