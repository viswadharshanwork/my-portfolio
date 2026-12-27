"use client";

import { useState } from "react";
import Image from "next/image";
import { Award, ExternalLink, GraduationCap, Trophy } from "lucide-react";
import {
  CERTIFICATIONS,
  PROFILE,
  SKILL_GROUPS,
  SPORTS_ACHIEVEMENTS,
} from "@/data/portfolio";

const LEVEL_STYLES = {
  Advanced: "bg-[#7FB069]/18 text-foreground border-[#7FB069]/40",
  Intermediate: "bg-[#5C84CA]/14 text-foreground border-[#5C84CA]/35",
  Beginner: "bg-surface text-foreground/80 border-border",
} as const;

export function SkillsAndCredentialsSection() {
  const [activeGroup, setActiveGroup] = useState<string>("all");

  const visibleGroups =
    activeGroup === "all"
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.id === activeGroup);

  return (
    <>
      {/* Skills Section — Interactive Categories, Zero Fake Percentage Bars */}
      <section
        id="skills"
        className="relative z-10 border-t border-border bg-background py-20 sm:py-28"
      >
        <div className="mx-auto max-w-[88rem] px-5 sm:px-10 lg:px-16">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono text-xs tracking-[0.14em] text-muted uppercase">
                • TECHNICAL TOOLKIT
              </p>
              <h2 className="mt-2 text-3xl font-bold leading-[1.02] tracking-[-0.03em] sm:text-5xl">
                Skills &amp; technologies
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] text-muted">
              <span className="inline-flex items-center gap-1.5">
                <span className="size-2 rounded-full bg-[#7FB069]" />
                Advanced
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="size-2 rounded-full bg-[#5C84CA]" />
                Intermediate
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="size-2 rounded-full bg-foreground/30" />
                Beginner
              </span>
            </div>
          </div>

          {/* Interactive category pills (horizontal scroll strip on mobile) */}
          <div className="no-scrollbar -mx-5 mt-8 flex flex-nowrap gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
            <button
              type="button"
              onClick={() => setActiveGroup("all")}
              className={`min-h-[42px] shrink-0 cursor-pointer whitespace-nowrap rounded-full border px-4 py-2 font-mono text-xs font-medium transition sm:min-h-0 ${
                activeGroup === "all"
                  ? "border-foreground bg-primary text-primary-foreground"
                  : "border-border bg-card text-foreground hover:bg-surface"
              }`}
            >
              All Categories
            </button>
            {SKILL_GROUPS.map((group) => {
              const active = activeGroup === group.id;
              return (
                <button
                  key={group.id}
                  type="button"
                  onClick={() => setActiveGroup(group.id)}
                  className={`min-h-[42px] shrink-0 cursor-pointer whitespace-nowrap rounded-full border px-4 py-2 font-mono text-xs font-medium transition sm:min-h-0 ${
                    active
                      ? "border-foreground bg-primary text-primary-foreground"
                      : "border-border bg-card text-foreground hover:bg-surface"
                  }`}
                >
                  {group.label}
                </button>
              );
            })}
          </div>

          {/* Skill groups grid */}
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {visibleGroups.map((group) => (
              <div
                key={group.id}
                className="flex flex-col justify-between rounded-[24px] border border-border bg-card p-5 transition hover:border-foreground/25 sm:p-6"
              >
                <div>
                  <h3 className="text-lg font-semibold tracking-[-0.02em]">
                    {group.label}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted">
                    {group.description}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item.name}
                      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium ${LEVEL_STYLES[item.level]}`}
                    >
                      <span>{item.name}</span>
                      <span className="font-mono text-[10px] opacity-65">
                        {item.level}
                      </span>
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Education & Academic Areas ribbon */}
          <div className="mt-10 rounded-[24px] border border-border bg-surface/55 p-6 sm:p-7">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.12em] text-muted uppercase">
                  <GraduationCap className="size-4" />
                  <span>EDUCATION · {PROFILE.batch}</span>
                </div>
                <h3 className="mt-2 text-xl font-semibold tracking-[-0.02em]">
                  {PROFILE.campus}
                </h3>
                <p className="mt-1 text-sm text-foreground/80">
                  {PROFILE.degree} · {PROFILE.yearLabel}
                </p>
                <p className="mt-1 font-mono text-xs text-muted">
                  Additional learning: {PROFILE.additionalLearning}
                </p>
              </div>
              <div className="flex flex-wrap gap-2 lg:col-span-7 lg:justify-end">
                {PROFILE.academicAreas.map((area) => (
                  <span
                    key={area}
                    className="rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground/85"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications & Sports Achievements */}
      <section
        id="credentials"
        className="relative z-10 border-t border-border bg-background pb-28 pt-20 sm:pb-32 sm:pt-24"
      >
        <div className="mx-auto max-w-[88rem] px-5 sm:px-10 lg:px-16">
          <div className="space-y-2">
            <p className="font-mono text-xs tracking-[0.14em] text-muted uppercase">
              • CERTIFICATIONS &amp; ACHIEVEMENTS
            </p>
            <h2 className="text-3xl font-bold leading-[1.02] tracking-[-0.03em] sm:text-5xl">
              Credentials &amp; beyond engineering
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CERTIFICATIONS.map((cert) => (
              <article
                key={cert.id}
                className="group flex flex-col overflow-hidden rounded-[24px] border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-foreground/30 hover:shadow-[0_22px_44px_-24px_rgba(26,24,24,0.28)]"
              >
                {/* Framed actual certificate preview */}
                <a
                  href={cert.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${cert.title} certificate PDF in a new tab`}
                  className="block w-full shrink-0 border-b border-border bg-[#ece8e3] p-4 dark:bg-[#191616]"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-white shadow-[0_8px_24px_-12px_rgba(26,24,24,0.28)] transition-transform duration-500 group-hover:scale-[1.03]">
                    <Image
                      src={cert.previewImage}
                      alt={cert.previewAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-contain object-center"
                    />
                  </div>
                </a>

                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex size-8 items-center justify-center rounded-full border border-border bg-background text-foreground">
                        <Award className="size-4" />
                      </span>
                      <span className="rounded-full border border-foreground/15 bg-background px-3 py-1 font-mono text-[10px] tracking-[0.08em] text-foreground uppercase">
                        {cert.badge}
                      </span>
                    </div>

                    <h3 className="mt-4 text-xl font-semibold leading-snug tracking-[-0.02em]">
                      {cert.title}
                    </h3>
                    <p className="mt-1.5 font-mono text-xs text-muted">
                      {cert.organization}
                    </p>
                    <p className="mt-0.5 font-mono text-[11px] text-muted/90">
                      {cert.period}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-foreground/82">
                      {cert.summary}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-border pt-4">
                    <ul className="space-y-1.5 font-mono text-xs text-foreground/80">
                      {cert.details.map((d) => (
                        <li key={d} className="flex gap-2">
                          <span className="text-muted">·</span>
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                    {cert.note && (
                      <p className="mt-2.5 text-[11px] italic text-muted">
                        {cert.note}
                      </p>
                    )}

                    <a
                      href={cert.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-medium text-primary-foreground transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/50 sm:min-h-0"
                    >
                      <span>View Certificate</span>
                      <ExternalLink className="size-3.5" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Sports & Achievements */}
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
            {SPORTS_ACHIEVEMENTS.map((entry) => (
              <div
                key={entry.sport}
                className="flex items-start gap-4 rounded-[24px] border border-border bg-card p-6"
              >
                <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-border bg-background text-foreground">
                  <Trophy className="size-4" />
                </span>
                <div>
                  <p className="font-mono text-[10px] tracking-[0.14em] text-muted uppercase">
                    SPORTS · {entry.subtitle}
                  </p>
                  <h3 className="mt-1 text-xl font-semibold tracking-[-0.02em]">
                    {entry.sport}
                  </h3>
                  <ul className="mt-2.5 space-y-1 text-sm text-foreground/82">
                    {entry.items.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span className="text-muted">—</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
