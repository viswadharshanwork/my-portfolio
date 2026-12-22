"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { DISCIPLINES, PROFILE } from "@/data/portfolio";

interface FooterSectionProps {
  onOpenContact: () => void;
}

export function FooterSection({ onOpenContact }: FooterSectionProps) {
  const [timeStr, setTimeStr] = useState<string>("—");

  useEffect(() => {
    const update = () => {
      setTimeStr(
        new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
        })
          .format(new Date())
          .replace(" ", "")
          .toLowerCase()
      );
    };
    update();
    const id = window.setInterval(update, 30_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div id="contact" className="relative z-20 -mt-8">
      <footer className="rounded-t-[2rem] bg-[color:var(--sf-bg)] px-5 pb-10 pt-20 text-[color:var(--sf-fg)] sm:px-10 sm:pt-24 lg:px-16">
        <div className="mx-auto max-w-[88rem]">
          {/* CTA block */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.14em] text-[#E8E4E0]/70 uppercase">
              <span
                className="size-2 rounded-full bg-[#8FBF7A] animate-status-pulse"
                aria-hidden="true"
              />
              <span>Open to collaborations &amp; project opportunities</span>
            </div>

            <h2 className="text-[clamp(2.5rem,7vw,5.8rem)] font-semibold leading-[0.96] tracking-[-0.035em]">
              Have an idea?
              <span className="block text-[#E8E4E0]/42">
                Let&apos;s build something.
              </span>
            </h2>

            <p className="max-w-[54ch] text-sm leading-relaxed text-[#E8E4E0]/72 sm:text-base">
              {PROFILE.professionalStatement}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={onOpenContact}
                className="inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#E8E4E0] px-6 py-3 text-sm font-medium text-[#1A1818] transition hover:opacity-90"
              >
                <span>Get in touch</span>
                <ArrowUpRight className="size-4" />
              </button>

              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-full border border-[#E8E4E0]/25 px-6 py-3 text-sm font-medium text-[#E8E4E0] transition hover:bg-[#E8E4E0]/10"
              >
                <span>{PROFILE.email}</span>
              </a>
            </div>
          </div>

          {/* Columns */}
          <div className="mt-16 grid grid-cols-2 gap-10 border-t border-[#E8E4E0]/14 pt-12 md:grid-cols-4">
            <div className="col-span-2 md:col-span-2">
              <p className="font-mono text-[11px] tracking-[0.14em] text-[#E8E4E0]/45 uppercase">
                Disciplines
              </p>
              <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
                {DISCIPLINES.map((d) => (
                  <Link
                    key={d.id}
                    href={`/projects/${d.id}`}
                    className="text-[#E8E4E0]/80 transition hover:text-[#E8E4E0]"
                  >
                    {d.doorLabel}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <p className="font-mono text-[11px] tracking-[0.14em] text-[#E8E4E0]/45 uppercase">
                Navigate
              </p>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link
                    href="/#home"
                    className="text-[#E8E4E0]/80 transition hover:text-[#E8E4E0]"
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#projects"
                    className="text-[#E8E4E0]/80 transition hover:text-[#E8E4E0]"
                  >
                    Projects
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#story"
                    className="text-[#E8E4E0]/80 transition hover:text-[#E8E4E0]"
                  >
                    My story
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#skills"
                    className="text-[#E8E4E0]/80 transition hover:text-[#E8E4E0]"
                  >
                    Skills
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#credentials"
                    className="text-[#E8E4E0]/80 transition hover:text-[#E8E4E0]"
                  >
                    Credentials
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="font-mono text-[11px] tracking-[0.14em] text-[#E8E4E0]/45 uppercase">
                Connect &amp; Status
              </p>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#E8E4E0]/80 transition hover:text-[#E8E4E0]"
                  >
                    GitHub ↗
                  </a>
                </li>
                <li>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#E8E4E0]/80 transition hover:text-[#E8E4E0]"
                  >
                    LinkedIn ↗
                  </a>
                </li>
                <li className="text-[#E8E4E0]/60">{PROFILE.location}</li>
                <li className="font-mono text-xs text-[#E8E4E0]/55 tabular-nums">
                  Local time · {timeStr} IST
                </li>
              </ul>
            </div>
          </div>

          {/* Legal & Back to top */}
          <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-[#E8E4E0]/12 pt-6 text-xs text-[#E8E4E0]/55">
            <p>
              © 2026 {PROFILE.name}. Mechatronics &amp; Automation Engineering,
              VIT Chennai.
            </p>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="inline-flex cursor-pointer items-center gap-1.5 text-[#E8E4E0]/75 transition hover:text-[#E8E4E0]"
            >
              <span>Back to top</span>
              <ArrowUp className="size-3.5" />
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
