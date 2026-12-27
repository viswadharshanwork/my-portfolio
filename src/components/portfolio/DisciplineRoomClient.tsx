"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import {
  DISCIPLINES,
  type DisciplineMeta,
} from "@/data/portfolio";
import { BackToTop } from "./BackToTop";
import { ContactModal } from "./ContactModal";
import { FooterSection } from "./FooterSection";
import { Navbar } from "./Navbar";
import { ProjectsShowcase } from "./ProjectsShowcase";
import { PullCord } from "./PullCord";

interface DisciplineRoomClientProps {
  discipline: DisciplineMeta;
}

export function DisciplineRoomClient({
  discipline,
}: DisciplineRoomClientProps) {
  const [contactOpen, setContactOpen] = useState(false);

  const otherRooms = DISCIPLINES.filter((d) => d.id !== discipline.id);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-background text-foreground">
      <Navbar variant="subpage" onOpenContact={() => setContactOpen(true)} />
      <PullCord />

      <main className="pt-[calc(5.5rem+env(safe-area-inset-top))] sm:pt-36">
        <section className="mx-auto max-w-[88rem] px-5 pb-6 sm:px-10 sm:pb-8 lg:px-16">
          <div className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.12em] text-muted uppercase sm:text-xs sm:tracking-[0.14em]">
            <span
              className="size-2.5 shrink-0 rounded-full"
              style={{ backgroundColor: discipline.doorColor }}
            />
            <span>{discipline.subtitle}</span>
          </div>

          <h1 className="mt-3 break-words text-[clamp(2.1rem,8.5vw,5.6rem)] font-semibold leading-[0.98] tracking-[-0.035em]">
            {discipline.doorLabel}
          </h1>

          <p className="mt-4 max-w-[54ch] text-base leading-relaxed text-muted sm:text-lg">
            {discipline.tagline}
          </p>

          <ul className="mt-6 flex flex-wrap gap-2.5">
            {discipline.highlights.map((h) => (
              <li
                key={h}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs text-foreground/85"
              >
                <Check className="size-3.5 text-muted" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </section>

        <ProjectsShowcase
          selectedDiscipline={discipline.id}
          onChangeDiscipline={() => {}}
          hideFilters
          title={`${discipline.doorLabel} builds`}
          subtitle={`Focused view of projects inside the ${discipline.doorLabel} room.`}
        />

        {/* Other Rooms Strip */}
        <section className="mx-auto max-w-[88rem] px-5 pb-28 pt-6 sm:px-10 lg:px-16">
          <p className="font-mono text-xs tracking-[0.14em] text-muted uppercase">
            • STEP INTO ANOTHER ROOM
          </p>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {otherRooms.map((room) => (
              <Link
                key={room.id}
                href={`/projects/${room.id}`}
                className="group flex items-center justify-between rounded-2xl border border-border bg-card p-5 transition hover:border-foreground/30"
              >
                <div>
                  <span
                    className="inline-block size-2.5 rounded-full"
                    style={{ backgroundColor: room.doorColor }}
                  />
                  <h3 className="mt-2 text-base font-semibold tracking-tight">
                    {room.doorLabel}
                  </h3>
                  <p className="mt-0.5 font-mono text-[11px] text-muted">
                    {room.projectIds.length}{" "}
                    {room.projectIds.length === 1 ? "project" : "projects"}
                  </p>
                </div>
                <ArrowRight className="size-4 text-muted transition-transform group-hover:translate-x-1 group-hover:text-foreground" />
              </Link>
            ))}
          </div>
        </section>
      </main>

      <FooterSection onOpenContact={() => setContactOpen(true)} />
      <BackToTop />

      <ContactModal
        open={contactOpen}
        onClose={() => setContactOpen(false)}
      />
    </div>
  );
}
