"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import {
  AlertCircle,
  ArrowUpRight,
  BarChart3,
  BookOpen,
  Clock,
  Cpu,
  Download,
  ExternalLink,
  FileText,
  FolderOpen,
  Layers,
  Network,
  X,
} from "lucide-react";
import { GitHubIcon } from "./SocialIcons";
import {
  DISCIPLINES,
  PROJECTS,
  type DisciplineId,
  type ProjectItem,
  type ProjectResource,
  type ProjectResourceType,
} from "@/data/portfolio";

const RESOURCE_META: Record<
  ProjectResourceType,
  { badge: string; actionLabel: string }
> = {
  "technical-doc": { badge: "Tech Doc", actionLabel: "Open Document" },
  report: { badge: "Project Report", actionLabel: "Open Report" },
  architecture: { badge: "Architecture", actionLabel: "View Diagram" },
  circuit: { badge: "Circuit Diagram", actionLabel: "View Diagram" },
  results: { badge: "Test Results", actionLabel: "View Results" },
  github: { badge: "GitHub", actionLabel: "Open Repository" },
  "live-demo": { badge: "Live Demo", actionLabel: "Open Live Demo" },
};

function ResourceIcon({ type }: { type: ProjectResourceType }) {
  switch (type) {
    case "technical-doc":
      return <BookOpen className="size-4" />;
    case "report":
      return <FileText className="size-4" />;
    case "architecture":
      return <Network className="size-4" />;
    case "circuit":
      return <Cpu className="size-4" />;
    case "results":
      return <BarChart3 className="size-4" />;
    case "github":
      return <GitHubIcon className="size-4" />;
    case "live-demo":
      return <ExternalLink className="size-4" />;
  }
}

function getResourceFileLabel(resource: ProjectResource): string {
  const lower = resource.url.toLowerCase();
  if (lower.endsWith(".pdf")) return "PDF";
  if (lower.endsWith(".svg")) return "SVG";
  if (lower.endsWith(".png")) return "PNG";
  if (lower.endsWith(".jpg") || lower.endsWith(".jpeg")) return "JPG";
  if (resource.type === "github") return "GitHub";
  if (resource.type === "live-demo") return "Web";
  return RESOURCE_META[resource.type].badge;
}

export type ProjectFilter = DisciplineId | "all" | "recent";

function formatPublishedDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(y, m - 1, d)));
}

interface ProjectsShowcaseProps {
  selectedDiscipline: ProjectFilter;
  onChangeDiscipline: (id: ProjectFilter) => void;
  title?: string;
  subtitle?: string;
  hideFilters?: boolean;
}

export function ProjectsShowcase({
  selectedDiscipline,
  onChangeDiscipline,
  title = "Selected engineering & software work",
  subtitle = "Seventeen builds across AI agents, geospatial deep learning, cheminformatics, machine learning, web audio, full-stack web, embedded systems, robotics, and CAD — documented honestly with real scope and limits.",
  hideFilters = false,
}: ProjectsShowcaseProps) {
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const modalCloseBtnRef = useRef<HTMLButtonElement | null>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  const visibleProjects =
    selectedDiscipline === "all"
      ? PROJECTS
      : selectedDiscipline === "recent"
        ? [...PROJECTS].sort((a, b) => {
            const dateCmp = (b.publishedAt ?? "").localeCompare(
              a.publishedAt ?? ""
            );
            if (dateCmp !== 0) return dateCmp;
            return Number(b.number) - Number(a.number);
          })
        : PROJECTS.filter((p) => p.discipline === selectedDiscipline);

  useEffect(() => {
    if (!activeProject) return;
    lastFocusedRef.current = document.activeElement as HTMLElement | null;
    modalCloseBtnRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveProject(null);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      lastFocusedRef.current?.focus();
    };
  }, [activeProject]);

  return (
    <section
      id="projects"
      className="relative z-10 bg-background py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[88rem] px-5 sm:px-10 lg:px-16">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="space-y-2.5">
            <p className="font-mono text-xs tracking-[0.14em] text-muted uppercase">
              • FEATURED PROJECTS
            </p>
            <h2 className="max-w-[18ch] text-3xl font-bold leading-[1.02] tracking-[-0.03em] sm:text-5xl">
              {title}
            </h2>
          </div>
          <p className="max-w-[44ch] text-sm leading-relaxed text-muted sm:text-[0.95rem]">
            {subtitle}
          </p>
        </div>

        {/* Filter pills synced with the architectural doors (scrollable strip on mobile) */}
        {!hideFilters && (
          <div className="no-scrollbar -mx-5 mt-8 flex flex-nowrap items-center gap-2 overflow-x-auto border-b border-border px-5 pb-5 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-6">
            <button
              type="button"
              onClick={() => onChangeDiscipline("all")}
              className={`min-h-[42px] shrink-0 cursor-pointer whitespace-nowrap rounded-full border px-4 py-2 font-mono text-xs font-medium transition sm:min-h-0 ${
                selectedDiscipline === "all"
                  ? "border-foreground bg-primary text-primary-foreground"
                  : "border-border bg-card text-foreground hover:bg-surface"
              }`}
            >
              All ({PROJECTS.length})
            </button>
            <button
              type="button"
              onClick={() => onChangeDiscipline("recent")}
              aria-label="Show projects ordered from newest to oldest published"
              className={`inline-flex min-h-[42px] shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border px-4 py-2 font-mono text-xs font-medium transition sm:min-h-0 ${
                selectedDiscipline === "recent"
                  ? "border-foreground bg-primary text-primary-foreground"
                  : "border-border bg-card text-foreground hover:bg-surface"
              }`}
            >
              <Clock className="size-3.5" />
              <span>Recent</span>
            </button>
            {DISCIPLINES.map((d) => {
              const active = selectedDiscipline === d.id;
              return (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => onChangeDiscipline(d.id)}
                  className={`inline-flex min-h-[42px] shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border px-4 py-2 font-mono text-xs font-medium transition sm:min-h-0 ${
                    active
                      ? "border-foreground bg-primary text-primary-foreground"
                      : "border-border bg-card text-foreground hover:bg-surface"
                  }`}
                >
                  <span
                    className="size-2 rounded-full"
                    style={{
                      backgroundColor: active ? "currentColor" : d.doorColor,
                    }}
                  />
                  <span>{d.shortLabel}</span>
                  <span className="opacity-60">({d.projectIds.length})</span>
                </button>
              );
            })}
          </div>
        )}

        {/* Sticky stacked project cards matching reference /web-developer/ deck */}
        <div className="mt-8 flex flex-col gap-6 sm:mt-10 sm:gap-10">
          {visibleProjects.map((project, index) => {
            const reversed = index % 2 === 1;
            const discipline = DISCIPLINES.find(
              (d) => d.id === project.discipline
            );
            const stickyTop = `calc(var(--nav-h) + ${Math.min(index, 5) * 14}px)`;

            return (
              <article
                key={project.id}
                style={{ top: stickyTop }}
                className="group relative rounded-[24px] border border-border bg-card p-4 shadow-[0_20px_50px_-28px_rgba(26,24,24,0.22)] transition-shadow hover:shadow-[0_24px_56px_-24px_rgba(26,24,24,0.3)] sm:rounded-[28px] sm:p-8 lg:sticky lg:p-10"
              >
                <div className="grid grid-cols-1 items-center gap-5 lg:grid-cols-12 lg:gap-10">
                  {/* Visual mockup column */}
                  <div
                    className={`lg:col-span-7 ${reversed ? "lg:order-2" : ""}`}
                  >
                    <div
                      className={`relative overflow-hidden transition-transform duration-500 group-hover:scale-[1.01] ${
                        project.deviceFrame === "desktop"
                          ? "rounded-[20px] border-[6px] border-[#1A1818] bg-[#1A1818] shadow-[0_22px_40px_-20px_rgba(0,0,0,0.45)]"
                          : project.deviceFrame === "mobile"
                            ? "rounded-[24px] border border-border bg-surface p-2 shadow-sm"
                            : "rounded-[22px] border border-border bg-surface shadow-sm"
                      }`}
                    >
                      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[14px] bg-[#1A1818]/5">
                        <Image
                          src={project.image}
                          alt={project.imageAlt}
                          fill
                          unoptimized={project.image.endsWith(".svg")}
                          sizes="(max-width: 1024px) 100vw, 55vw"
                          priority={index < 2}
                          className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Metadata & actions column */}
                  <div
                    className={`flex flex-col justify-between gap-4 lg:col-span-5 ${
                      reversed ? "lg:order-1" : ""
                    }`}
                  >
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] tracking-[0.12em] text-muted uppercase">
                        <span className="tabular-nums text-foreground/75">
                          {project.number}
                        </span>
                        {selectedDiscipline === "recent" &&
                          project.publishedAt && (
                            <>
                              <span>·</span>
                              <span className="text-foreground/85">
                                {formatPublishedDate(project.publishedAt)}
                              </span>
                            </>
                          )}
                        <span>·</span>
                        <span>{project.status}</span>
                      </div>

                      <h3 className="break-words text-[1.35rem] font-semibold leading-[1.15] tracking-[-0.025em] min-[360px]:text-2xl sm:text-[1.9rem]">
                        {project.title}
                      </h3>

                      <p className="font-mono text-[11px] text-muted">
                        {project.category} · {project.development}
                      </p>

                      <p className="text-sm leading-relaxed text-foreground/82 sm:text-[0.95rem]">
                        {project.summary}
                      </p>

                      {/* Key highlight metrics (only for Project 01 real Review 2 numbers) */}
                      {project.metrics && (
                        <div className="grid grid-cols-3 gap-2 rounded-2xl border border-border bg-background/60 p-3">
                          {project.metrics.slice(0, 3).map((m) => (
                            <div key={m.label}>
                              <p className="font-mono text-[10px] text-muted uppercase">
                                {m.label}
                              </p>
                              <p className="text-sm font-semibold tabular-nums">
                                {m.value}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Sub-project pills for Personal Websites */}
                      {project.subProjects && (
                        <div className="flex flex-wrap gap-1.5">
                          {project.subProjects.map((sub) => (
                            <span
                              key={sub.name}
                              className="inline-flex items-center gap-1 rounded-full border border-border bg-background px-2.5 py-1 text-[11px] font-medium"
                            >
                              <Layers className="size-3 text-muted" />
                              {sub.name}
                            </span>
                          ))}
                        </div>
                      )}

                      {/* Concept formula for Solar Rig */}
                      {project.conceptFormula && (
                        <p className="rounded-xl border border-border bg-background/70 px-3 py-2 font-mono text-[11px] text-foreground/85">
                          {project.conceptFormula}
                        </p>
                      )}

                      {/* Tech pills */}
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-foreground/15 bg-background/65 px-2.5 py-1 font-mono text-[11px] text-foreground/80"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* Honest disclaimer when required */}
                      {project.disclaimer && (
                        <p className="flex items-start gap-2 rounded-xl border border-foreground/12 bg-surface/65 px-3 py-2 text-[11px] leading-relaxed text-muted">
                          <AlertCircle className="mt-0.5 size-3.5 shrink-0" />
                          <span>{project.disclaimer}</span>
                        </p>
                      )}
                    </div>

                    {/* Action buttons */}
                    <div className="flex flex-wrap items-center gap-2 pt-2 sm:gap-2.5">
                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-medium text-primary-foreground transition hover:opacity-90 sm:min-h-0"
                      >
                        <span>Project details</span>
                        <ArrowUpRight className="size-3.5" />
                      </button>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-foreground/20 bg-background px-4 py-2.5 text-xs font-medium text-foreground transition hover:bg-surface sm:min-h-0"
                        >
                          <ExternalLink className="size-3.5" />
                          <span>{project.liveLabel ?? "Live demo"}</span>
                        </a>
                      )}

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-foreground/20 bg-transparent px-4 py-2.5 text-xs font-medium text-foreground transition hover:bg-surface sm:min-h-0"
                        >
                          <GitHubIcon className="size-3.5" />
                          <span>{project.githubLabel ?? "GitHub"}</span>
                        </a>
                      )}

                      {discipline && hideFilters === false && (
                        <Link
                          href={`/projects/${discipline.id}`}
                          className="ml-auto hidden font-mono text-[11px] text-muted underline-offset-4 transition hover:text-foreground hover:underline sm:inline"
                        >
                          {discipline.shortLabel} room →
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Case Study / Detail Modal */}
      {activeProject &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={activeProject.title}
            onClick={() => setActiveProject(null)}
            className="animate-overlay-in fixed inset-0 z-[78] flex items-end justify-center bg-black/60 p-0 backdrop-blur-sm sm:items-center sm:p-5"
          >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-sheet-in max-h-[94dvh] w-full max-w-3xl overflow-y-auto overscroll-contain rounded-t-[1.75rem] border border-border bg-[color:var(--panel)] text-foreground shadow-2xl sm:max-h-[90svh] sm:rounded-[2rem]"
          >
            {/* Sticky modal header so Close button stays reachable on mobile */}
            <div className="sticky top-0 z-10 border-b border-border bg-[color:var(--panel)]/95 px-5 pb-4 pt-3 backdrop-blur-md sm:px-8 sm:pb-5 sm:pt-6">
              <div
                aria-hidden="true"
                className="mx-auto mb-3 h-1 w-10 rounded-full bg-foreground/20 sm:hidden"
              />
              <div className="flex items-start justify-between gap-3 sm:gap-4">
                <div className="min-w-0">
                  <p className="font-mono text-[10px] tracking-[0.12em] text-muted uppercase sm:text-[11px] sm:tracking-[0.14em]">
                    PROJECT {activeProject.number} · {activeProject.status}
                  </p>
                  <h3 className="mt-1 break-words text-xl font-bold leading-tight tracking-[-0.025em] min-[360px]:text-2xl sm:mt-1.5 sm:text-3xl">
                    {activeProject.title}
                  </h3>
                  <p className="mt-1 break-words font-mono text-[11px] text-muted sm:text-xs">
                    {activeProject.category} · {activeProject.development}
                  </p>
                </div>
                <button
                  ref={modalCloseBtnRef}
                  type="button"
                  onClick={() => setActiveProject(null)}
                  aria-label="Close project details"
                  className="inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border bg-card transition hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/40 sm:size-9"
                >
                  <X className="size-4" />
                </button>
              </div>
            </div>

            <div className="px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-5 sm:px-8 sm:pb-8 sm:pt-6">
            <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-border bg-surface">
              <Image
                src={activeProject.image}
                alt={activeProject.imageAlt}
                fill
                unoptimized={activeProject.image.endsWith(".svg")}
                sizes="(max-width: 768px) 100vw, 720px"
                className="object-cover"
              />
            </div>

            <p className="mt-5 text-sm leading-relaxed text-foreground/85 sm:text-[0.96rem]">
              {activeProject.overview}
            </p>

            {/* Full Review 2 metrics for Fraud Detection */}
            {activeProject.metrics && (
              <div className="mt-5 rounded-2xl border border-border bg-card p-4">
                <p className="font-mono text-[11px] tracking-[0.12em] text-muted uppercase">
                  Reported Evaluation Metrics
                </p>
                <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {activeProject.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-xl border border-border bg-background/60 p-3"
                    >
                      <p className="font-mono text-[10px] text-muted uppercase">
                        {m.label}
                      </p>
                      <p className="mt-0.5 text-lg font-semibold tabular-nums">
                        {m.value}
                      </p>
                    </div>
                  ))}
                </div>
                {activeProject.metricsNote && (
                  <p className="mt-3 text-xs text-muted">
                    {activeProject.metricsNote}
                  </p>
                )}
              </div>
            )}

            {/* Features & Hardware */}
            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="rounded-2xl border border-border bg-card p-4">
                <h4 className="font-mono text-[11px] tracking-[0.12em] text-muted uppercase">
                  Key Features
                </h4>
                <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-foreground/85">
                  {activeProject.features.map((f) => (
                    <li key={f} className="flex gap-2">
                      <span className="text-muted">—</span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {(activeProject.contributions || activeProject.hardware) && (
                <div className="rounded-2xl border border-border bg-card p-4">
                  <h4 className="flex items-center gap-1.5 font-mono text-[11px] tracking-[0.12em] text-muted uppercase">
                    <Cpu className="size-3.5" />
                    <span>
                      {activeProject.hardware
                        ? "Hardware & Stack"
                        : "Personal Contributions"}
                    </span>
                  </h4>
                  <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-foreground/85">
                    {(
                      activeProject.hardware ??
                      activeProject.contributions ??
                      []
                    ).map((item) => (
                      <li key={item} className="flex gap-2">
                        <span className="text-muted">—</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  {activeProject.hardware && activeProject.contributions && (
                    <>
                      <h5 className="mt-4 font-mono text-[10px] tracking-[0.12em] text-muted uppercase">
                        My Contributions
                      </h5>
                      <p className="mt-1 text-xs leading-relaxed text-foreground/80">
                        {activeProject.contributions.join(" · ")}
                      </p>
                    </>
                  )}
                </div>
              )}
            </div>

            {activeProject.teamMembers && (
              <p className="mt-4 font-mono text-xs text-muted">
                Team: {activeProject.teamMembers.join(", ")}
              </p>
            )}

            {activeProject.futureScope && (
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="font-mono text-[11px] text-muted uppercase">
                  Future scope:
                </span>
                {activeProject.futureScope.map((scope) => (
                  <span
                    key={scope}
                    className="rounded-full border border-border bg-card px-2.5 py-1 text-[11px]"
                  >
                    {scope}
                  </span>
                ))}
              </div>
            )}

            {activeProject.disclaimer && (
              <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-foreground/15 bg-surface/70 p-3.5 text-xs leading-relaxed text-foreground/80">
                <AlertCircle className="mt-0.5 size-4 shrink-0" />
                <span>{activeProject.disclaimer}</span>
              </div>
            )}

            {/* Project Resources (modal only — keeps cards uncluttered) */}
            {activeProject.resources && activeProject.resources.length > 0 && (
              <section
                aria-labelledby="project-resources-heading"
                className="mt-6"
              >
                <h4
                  id="project-resources-heading"
                  className="flex items-center gap-1.5 font-mono text-[11px] tracking-[0.12em] text-muted uppercase"
                >
                  <FolderOpen className="size-3.5" />
                  <span>Project Resources</span>
                </h4>

                <div
                  className={`mt-3 grid grid-cols-1 gap-3 ${
                    activeProject.resources.length > 1 ? "sm:grid-cols-2" : ""
                  }`}
                >
                  {activeProject.resources.map((resource) => {
                    const meta = RESOURCE_META[resource.type];
                    const fileLabel = getResourceFileLabel(resource);
                    const isPdf = resource.url.toLowerCase().endsWith(".pdf");
                    const isLocalAsset = resource.url.startsWith("/");

                    return (
                      <div
                        key={`${resource.type}-${resource.url}`}
                        className="group flex flex-col justify-between gap-3 rounded-2xl border border-border bg-card p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-foreground/30 hover:shadow-[0_12px_28px_-18px_rgba(26,24,24,0.3)]"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-border bg-background text-foreground transition-colors group-hover:border-foreground/25">
                              <ResourceIcon type={resource.type} />
                            </span>
                            <div className="flex flex-wrap items-center justify-end gap-1.5 font-mono text-[10px] tracking-[0.06em] uppercase">
                              <span className="rounded-full border border-foreground/15 bg-background px-2.5 py-0.5 text-foreground/85">
                                {meta.badge}
                              </span>
                              {(fileLabel.toLowerCase() !== meta.badge.toLowerCase() ||
                                resource.fileSize) && (
                                <span className="rounded-full border border-border bg-surface/60 px-2 py-0.5 text-muted">
                                  {fileLabel}
                                  {resource.fileSize ? ` · ${resource.fileSize}` : ""}
                                </span>
                              )}
                            </div>
                          </div>

                          <h5 className="mt-3 text-sm font-semibold leading-snug tracking-[-0.015em]">
                            {resource.title}
                          </h5>
                          <p className="mt-1 text-xs leading-relaxed text-muted">
                            {resource.description}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 pt-1">
                          <a
                            href={resource.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-medium text-primary-foreground transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/40 sm:min-h-0 sm:px-3.5 sm:py-1.5 sm:text-[11px]"
                          >
                            <span>{isPdf ? "View PDF" : meta.actionLabel}</span>
                            <ExternalLink className="size-3.5 sm:size-3" />
                          </a>

                          {isLocalAsset && (
                            <a
                              href={resource.url}
                              download
                              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-foreground/20 bg-background px-4 py-2 text-xs font-medium text-foreground transition hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/40 sm:min-h-0 sm:px-3.5 sm:py-1.5 sm:text-[11px]"
                            >
                              <Download className="size-3.5 sm:size-3" />
                              <span>{isPdf ? "Download PDF" : "Download"}</span>
                            </a>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
              <div className="flex flex-wrap gap-1.5">
                {activeProject.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-border bg-background px-2.5 py-1 font-mono text-[11px]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {activeProject.liveUrl && (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-foreground/20 bg-background px-5 py-2.5 text-xs font-medium text-foreground transition hover:bg-surface sm:min-h-0"
                  >
                    <ExternalLink className="size-3.5" />
                    <span>{activeProject.liveLabel ?? "Live demo"}</span>
                  </a>
                )}
                {activeProject.githubUrl && (
                  <a
                    href={activeProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-medium text-primary-foreground transition hover:opacity-90 sm:min-h-0"
                  >
                    <GitHubIcon className="size-3.5" />
                    <span>{activeProject.githubLabel ?? "View on GitHub"}</span>
                  </a>
                )}
              </div>
            </div>
            </div>
          </div>
        </div>,
          document.body
        )}
    </section>
  );
}
