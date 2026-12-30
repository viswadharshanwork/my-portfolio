"use client";

import Image from "next/image";
import { ArrowDown, ArrowUpRight, Mail, Sparkles } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { FlipCalendar } from "./FlipCalendar";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";

interface HeroSectionProps {
  onOpenContact: () => void;
  onOpenProfileCard: () => void;
}

export function HeroSection({
  onOpenContact,
  onOpenProfileCard,
}: HeroSectionProps) {
  return (
    <section
      id="home"
      className="hero-surface relative z-20 flex min-h-[100svh] flex-col justify-between overflow-hidden pt-[calc(4.75rem+env(safe-area-inset-top))] sm:pt-28"
    >
      <div className="mx-auto grid w-full max-w-[88rem] flex-1 grid-cols-1 items-end gap-6 px-4 pb-0 min-[360px]:px-5 sm:gap-8 sm:px-10 lg:grid-cols-12 lg:gap-8 lg:px-16">
        {/* Left editorial column */}
        <div className="flex flex-col justify-center gap-4 pb-4 pt-2 sm:gap-6 sm:pb-6 sm:pt-3 lg:col-span-7 lg:self-center lg:pb-16 lg:pt-0">
          <div className="inline-flex w-fit items-center gap-2 font-mono text-[11px] tracking-[0.1em] text-muted uppercase min-[360px]:tracking-[0.12em] sm:text-xs">
            <span
              className="size-1.5 shrink-0 rounded-full bg-[#7FB069] animate-status-pulse"
              aria-hidden="true"
            />
            <span>Intelligent Systems Builder · VIT Chennai</span>
          </div>

          <div className="space-y-3 sm:space-y-4">
            <h1 className="text-[2.1rem] font-semibold leading-[0.98] tracking-[-0.03em] text-foreground min-[360px]:text-[2.35rem] sm:text-[3.75rem] lg:text-[4.6rem]">
              Hi, I&apos;m {PROFILE.firstName}.
              <span className="mt-1 block text-foreground/55">
                Building intelligent
              </span>
            </h1>

            <div className="pt-1">
              <FlipCalendar />
            </div>

            <p className="max-w-[54ch] text-[0.94rem] leading-relaxed text-foreground/78 min-[360px]:text-base sm:text-[1.06rem]">
              <strong className="font-semibold text-foreground">
                {PROFILE.headline}
              </strong>{" "}
              {PROFILE.supportingText}
            </p>
          </div>

          {/* Primary CTAs */}
          <div className="flex flex-wrap items-center gap-2.5 pt-1 sm:gap-3">
            <a
              href="#projects"
              className="group inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-primary py-1.5 pl-5 pr-1.5 text-sm font-medium text-primary-foreground transition hover:opacity-92 sm:gap-3 sm:pl-6"
            >
              <span>View My Work</span>
              <span className="inline-flex size-9 items-center justify-center rounded-full bg-primary-foreground/15 transition-transform group-hover:translate-x-0.5">
                <ArrowUpRight className="size-4" />
              </span>
            </a>

            <button
              type="button"
              onClick={onOpenContact}
              className="inline-flex min-h-[48px] cursor-pointer items-center justify-center rounded-full border border-foreground/22 bg-transparent px-5 text-sm font-medium text-foreground transition hover:border-foreground/50 hover:bg-foreground/5 sm:h-12 sm:px-6"
            >
              Get In Touch
            </button>
          </div>

          {/* Social links row */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-0.5 font-mono text-xs text-muted sm:gap-5 sm:pt-1">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[38px] items-center gap-1.5 transition hover:text-foreground sm:min-h-0"
            >
              <GitHubIcon className="size-3.5" />
              <span>GitHub</span>
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[38px] items-center gap-1.5 transition hover:text-foreground sm:min-h-0"
            >
              <LinkedInIcon className="size-3.5" />
              <span>LinkedIn</span>
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex min-h-[38px] max-w-full items-center gap-1.5 transition hover:text-foreground sm:min-h-0"
            >
              <Mail className="size-3.5 shrink-0" />
              <span className="truncate">
                {PROFILE.email}
              </span>
            </a>
          </div>
        </div>

        {/* Right sculptural engineering visual stage */}
        <div className="relative mx-auto flex w-full max-w-[300px] items-end justify-center min-[360px]:max-w-[330px] min-[390px]:max-w-[360px] lg:col-span-5 lg:max-w-none lg:justify-end">
          <div className="relative aspect-[3/4] w-full max-w-[430px] overflow-hidden rounded-t-[2rem] border-x border-t border-foreground/10 bg-[#ded8d3] shadow-[0_-10px_40px_-20px_rgba(26,24,24,0.22)]">
            <Image
              src="/images/portfolio/viswa-hero.jpg"
              alt="Portrait of Viswa Dharshan S"
              fill
              priority
              sizes="(max-width: 1024px) 360px, 430px"
              className="object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1A1818]/45 via-transparent to-transparent" />

            {/* Subtle overlaid pill matching the reference ability-card button */}
            <button
              type="button"
              onClick={onOpenProfileCard}
              className="absolute bottom-4 left-4 inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-[#E8E4E0]/25 bg-[#1A1818]/80 px-4 py-2 text-xs font-medium text-[#E8E4E0] backdrop-blur-md transition hover:scale-[1.03] hover:bg-[#1A1818] sm:bottom-5 sm:left-5 sm:min-h-0"
            >
              <Sparkles className="size-3.5 text-[#D6B26E]" />
              <span>My profile card</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom status bar matching reference hero__bar */}
      <div className="relative z-10 border-t border-foreground/10 px-4 min-[360px]:px-5 sm:px-10 lg:px-16">
        <div className="mx-auto flex h-14 max-w-[88rem] items-center justify-between gap-2 font-mono text-[10px] tracking-[0.1em] text-muted uppercase min-[360px]:text-[11px] min-[360px]:tracking-[0.12em]">
          <span>B.TECH · {PROFILE.batch}</span>
          <span className="hidden sm:inline">{PROFILE.location}</span>
          <a
            href="#disciplines"
            className="inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap transition hover:text-foreground"
          >
            <span>Scroll to explore</span>
            <ArrowDown className="size-3.5 animate-nudge" />
          </a>
        </div>
      </div>
    </section>
  );
}
