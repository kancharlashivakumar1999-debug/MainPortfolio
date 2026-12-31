import { type MouseEvent, useEffect, useMemo, useRef, useState } from "react";
import { projects, type ProjectItem } from "../data";
import { ArrowUpRightIcon, CloseIcon, GitHubIcon } from "./Icons";

function ProjectPreview({ type }: { type: ProjectItem["visualType"] }) {
  if (type === "erp") {
    return (
      <div
        aria-hidden="true"
        className="flex h-full w-full flex-col justify-between bg-surface p-5"
      >
        <div className="flex items-center justify-between">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-fg/30" />
            <span className="h-2.5 w-2.5 rounded-full bg-fg/15" />
          </div>
          <div className="h-3.5 w-16 rounded-full bg-fg/15" />
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <div className="rounded-lg border border-line bg-bg p-2.5 space-y-1.5">
            <div className="h-1.5 w-10 rounded bg-fg/25" />
            <div className="h-3 w-14 rounded bg-fg/65" />
          </div>
          <div className="rounded-lg border border-line bg-bg p-2.5 space-y-1.5">
            <div className="h-1.5 w-12 rounded bg-fg/25" />
            <div className="h-3 w-12 rounded bg-fg/40" />
          </div>
        </div>
        <div className="mt-2.5 rounded-xl border border-line bg-bg p-2.5 space-y-2">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-fg" />
            <div className="h-1.5 flex-1 rounded bg-fg/20" />
            <div className="h-3 w-10 rounded bg-fg/15" />
          </div>
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-fg/40" />
            <div className="h-1.5 flex-1 rounded bg-fg/15" />
            <div className="h-3 w-8 rounded bg-fg/15" />
          </div>
        </div>
      </div>
    );
  }

  if (type === "workflow") {
    return (
      <div
        aria-hidden="true"
        className="flex h-full w-full flex-col items-center justify-center bg-surface p-5 gap-2"
      >
        <div className="flex w-36 items-center gap-2 rounded-lg border border-line bg-bg px-3 py-2">
          <span className="h-2.5 w-2.5 rounded-sm bg-fg" />
          <div className="h-2 flex-1 rounded bg-fg/25" />
        </div>
        <div className="h-3 w-px bg-fg/30" />
        <div className="flex items-center gap-4">
          <div className="flex w-24 items-center gap-1.5 rounded-lg border border-line bg-bg px-2.5 py-2">
            <span className="h-2 w-2 rounded-full bg-fg/40" />
            <div className="h-1.5 flex-1 rounded bg-fg/20" />
          </div>
          <div className="flex w-24 items-center gap-1.5 rounded-lg border border-line bg-bg px-2.5 py-2">
            <span className="h-2 w-2 rounded-full bg-fg" />
            <div className="h-1.5 flex-1 rounded bg-fg/25" />
          </div>
        </div>
        <div className="h-3 w-px bg-fg/30" />
        <div className="flex w-36 items-center justify-center rounded-lg bg-fg px-3 py-2">
          <div className="h-1.5 w-20 rounded bg-bg/80" />
        </div>
      </div>
    );
  }

  if (type === "grid") {
    return (
      <div
        aria-hidden="true"
        className="flex h-full w-full flex-col justify-between bg-surface p-5"
      >
        <div className="flex items-center justify-between">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-fg/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-fg/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-fg/10" />
          </div>
          <div className="h-4 w-20 rounded-md bg-fg/10" />
        </div>
        <div className="mt-4 rounded-xl border border-line bg-bg p-3 space-y-2">
          <div className="grid grid-cols-4 gap-2 border-b border-line pb-2">
            <div className="h-2 rounded bg-fg/35" />
            <div className="h-2 rounded bg-fg/20" />
            <div className="h-2 rounded bg-fg/20" />
            <div className="h-2 rounded bg-fg/20" />
          </div>
          {[0, 1, 2].map((row) => (
            <div key={row} className="grid grid-cols-4 gap-2">
              <div className="h-2.5 rounded bg-fg/15" />
              <div className="h-2.5 rounded bg-fg/10" />
              <div className="h-2.5 rounded bg-fg/10" />
              <div className="h-2.5 rounded bg-fg/20" />
            </div>
          ))}
        </div>
        <div className="mt-3 flex justify-end gap-2">
          <span className="h-5 w-14 rounded-md border border-line bg-bg" />
          <span className="h-5 w-16 rounded-md bg-fg" />
        </div>
      </div>
    );
  }

  if (type === "analytics") {
    return (
      <div
        aria-hidden="true"
        className="flex h-full w-full flex-col justify-between bg-surface p-5"
      >
        <div className="flex items-center justify-between">
          <div className="h-3 w-24 rounded-full bg-fg/25" />
          <div className="h-5 w-5 rounded-full border border-line bg-bg" />
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2">
          <div className="h-10 rounded-lg border border-line bg-bg" />
          <div className="h-10 rounded-lg border border-line bg-bg" />
          <div className="h-10 rounded-lg border border-line bg-bg" />
        </div>
        <div className="mt-3 flex h-20 items-end justify-between gap-2 rounded-xl border border-line bg-bg px-4 pb-3 pt-4">
          {[42, 68, 52, 85, 64, 96, 74].map((h, idx) => (
            <span
              key={idx}
              className="flex-1 rounded-t-sm bg-fg/80"
              style={{ height: `${h}%`, opacity: 0.25 + idx * 0.1 }}
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="flex h-full w-full flex-col justify-between bg-surface p-5"
    >
      <div className="flex items-center gap-2 rounded-lg border border-line bg-bg px-3 py-2">
        <span className="h-2.5 w-2.5 rounded-full border border-fg/40" />
        <span className="h-2 w-28 rounded-full bg-fg/15" />
        <span className="ml-auto h-4 w-12 rounded bg-fg" />
      </div>
      <div className="mt-3 space-y-2">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="flex items-center justify-between rounded-lg border border-line bg-bg px-3 py-2.5"
          >
            <div className="space-y-1.5">
              <div className="h-2 w-24 rounded bg-fg/30" />
              <div className="h-1.5 w-16 rounded bg-fg/15" />
            </div>
            <div className="h-5 w-14 rounded-full border border-line bg-surface" />
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-center gap-1.5">
        <span className="h-4 w-4 rounded bg-fg/15" />
        <span className="h-4 w-4 rounded bg-fg" />
        <span className="h-4 w-4 rounded bg-fg/15" />
        <span className="h-4 w-4 rounded bg-fg/15" />
      </div>
    </div>
  );
}

function CaseStudyModal({
  project,
  onClose,
}: {
  project: ProjectItem;
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const prevFocus = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
      prevFocus?.focus();
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={`case-title-${project.id}`}
        className="thin-scroll relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[24px] border border-line bg-bg p-6 sm:p-8 shadow-premium"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute top-5 right-5 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-bg-alt text-fg transition-colors hover:bg-fg hover:text-bg cursor-pointer"
        >
          <CloseIcon width={17} height={17} />
        </button>

        <p className="font-mono text-xs uppercase tracking-widest text-muted">
          {project.category} · {project.role}
        </p>
        <h3
          id={`case-title-${project.id}`}
          className="mt-2 pr-12 text-3xl font-extrabold tracking-tight text-fg sm:text-4xl"
        >
          {project.name}
        </h3>
        <p className="mt-1 text-base font-medium text-muted">{project.subtitle}</p>

        <div className="mt-6 h-48 overflow-hidden rounded-2xl border border-line">
          <ProjectPreview type={project.visualType} />
        </div>

        <p className="mt-6 text-sm leading-relaxed text-fg sm:text-base">
          {project.summary}
        </p>

        <div className="mt-6">
          <p className="font-mono text-xs uppercase tracking-widest text-muted">
            Key Contributions
          </p>
          <ul className="mt-3 space-y-2.5 list-disc pl-5 text-sm leading-relaxed text-fg">
            {project.highlights.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
        </div>

        <div className="mt-6">
          <p className="font-mono text-xs uppercase tracking-widest text-muted">
            Tech Stack
          </p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <li
                key={tech}
                className="rounded-lg border border-line bg-surface px-3 py-1 font-mono text-xs text-fg"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-line pt-5">
          {project.links.live ? (
            <a
              href={project.links.live}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-sheen inline-flex items-center gap-1.5 rounded-xl bg-primary px-5 py-2.5 text-xs font-semibold text-primary-fg"
            >
              Live Project
              <ArrowUpRightIcon width={14} height={14} />
            </a>
          ) : null}
          {project.links.github ? (
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-bg-alt px-5 py-2.5 text-xs font-semibold text-fg transition-colors hover:bg-fg hover:text-bg"
            >
              <GitHubIcon width={14} height={14} />
              Source Code
            </a>
          ) : (
            !project.links.live && (
              <p className="font-mono text-[11px] text-muted">
                Proprietary / links not listed in resume — add URLs in src/data.ts
                if public.
              </p>
            )
          )}
        </div>
      </div>
    </div>
  );
}

const filters = [
  "All",
  "Full Stack",
  "Frontend",
  "Automation",
  "Angular",
  "ASP.NET Core",
  "PostgreSQL",
  "React",
];

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  const visibleProjects = useMemo(() => {
    if (activeFilter === "All") return projects;
    return projects.filter(
      (p) =>
        p.category === activeFilter ||
        p.stack.some((s) => s.toLowerCase() === activeFilter.toLowerCase())
    );
  }, [activeFilter]);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  };

  return (
    <div>
      {/* Filter pills */}
      <div
        role="group"
        aria-label="Filter projects"
        className="flex flex-wrap justify-center gap-2"
      >
        {filters.map((filter) => {
          const isSelected = activeFilter === filter;
          return (
            <button
              key={filter}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setActiveFilter(filter)}
              className={`rounded-full border px-4 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                isSelected
                  ? "border-primary bg-primary text-primary-fg"
                  : "border-line bg-bg-alt text-muted hover:border-fg/40 hover:text-fg"
              }`}
            >
              {filter}
            </button>
          );
        })}
      </div>

      {/* Chroma spotlight rounded card grid */}
      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visibleProjects.map((project) => (
          <article
            key={project.id}
            onMouseMove={handleMouseMove}
            className="spotlight-card shadow-premium flex flex-col rounded-[24px] border border-line bg-bg-alt"
          >
            <div className="relative z-10 h-48 overflow-hidden border-b border-line">
              <ProjectPreview type={project.visualType} />
            </div>

            <div className="relative z-10 flex flex-1 flex-col p-6">
              <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                {project.category} · {project.role}
              </p>
              <h3 className="mt-2 text-2xl font-bold tracking-tight text-fg">
                {project.name}
              </h3>
              <p className="text-sm font-medium text-muted">{project.subtitle}</p>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                {project.summary}
              </p>

              <ul className="mt-5 flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-md border border-line bg-bg px-2.5 py-1 font-mono text-[11px] text-fg"
                  >
                    {tech}
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => setSelected(project)}
                className="btn-sheen mt-6 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-primary px-4 py-2.5 text-xs font-semibold text-primary-fg cursor-pointer"
              >
                View Details
                <ArrowUpRightIcon width={14} height={14} />
              </button>
            </div>
          </article>
        ))}
      </div>

      {selected && (
        <CaseStudyModal project={selected} onClose={() => setSelected(null)} />
      )}
    </div>
  );
}
