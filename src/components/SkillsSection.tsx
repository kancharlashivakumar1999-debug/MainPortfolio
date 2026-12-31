import { type MouseEvent, useMemo, useState } from "react";
import { skillGroups } from "../data";
import { marqueeBrandSkills, shortSkillLabel, SkillIcon } from "./SkillIcons";

const categorySpanClasses: Record<string, string> = {
  Frontend: "lg:col-span-6",
  Backend: "lg:col-span-6",
  Database: "lg:col-span-6",
  "AI Development Tools": "lg:col-span-6",
  "Microsoft Power Platform": "lg:col-span-6",
  "Generative AI & LLMs": "lg:col-span-6",
  Practices: "lg:col-span-6",
  Integrations: "lg:col-span-6",
  Security: "lg:col-span-4",
  "Caching & Performance": "lg:col-span-4",
  Tools: "lg:col-span-4",
  Testing: "lg:col-span-12",
};

export function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const totalCount = useMemo(
    () => skillGroups.reduce((sum, g) => sum + g.items.length, 0),
    []
  );

  const activeGroup = useMemo(
    () => skillGroups.find((g) => g.category === activeCategory) ?? null,
    [activeCategory]
  );

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  };

  return (
    <div>
      {/* Official Brand Icon Marquee (LogoLoop) */}
      <div
        className="logoloop py-4"
        aria-label="Core technology logos"
        role="region"
      >
        <div className="logoloop-track gap-4">
          {[...marqueeBrandSkills, ...marqueeBrandSkills].map((skill, idx) => (
            <div
              key={`${skill}-${idx}`}
              className="group flex items-center gap-3 rounded-2xl border border-line bg-bg-alt px-4 py-2.5 transition-all duration-300 hover:-translate-y-1 hover:border-fg/35"
            >
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-surface text-fg transition-transform duration-300 group-hover:scale-110">
                <SkillIcon name={skill} size={20} />
              </span>
              <span className="text-xs font-semibold tracking-tight text-fg whitespace-nowrap">
                {shortSkillLabel(skill)}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Category Filter Pills with Counts */}
      <div
        role="group"
        aria-label="Filter skills by category"
        className="mt-10 flex flex-wrap justify-center gap-2"
      >
        <button
          type="button"
          aria-pressed={activeCategory === "All"}
          onClick={() => setActiveCategory("All")}
          className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-medium transition-all cursor-pointer ${
            activeCategory === "All"
              ? "border-primary bg-primary text-primary-fg"
              : "border-line bg-bg-alt text-muted hover:border-fg/40 hover:text-fg"
          }`}
        >
          <span>All</span>
          <span
            className={`font-mono text-[10px] ${
              activeCategory === "All" ? "text-primary-fg/75" : "text-muted"
            }`}
          >
            {totalCount}
          </span>
        </button>

        {skillGroups.map((group) => {
          const isSelected = activeCategory === group.category;
          return (
            <button
              key={group.category}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setActiveCategory(group.category)}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                isSelected
                  ? "border-primary bg-primary text-primary-fg"
                  : "border-line bg-bg-alt text-muted hover:border-fg/40 hover:text-fg"
              }`}
            >
              <span>{group.category}</span>
              <span
                className={`font-mono text-[10px] ${
                  isSelected ? "text-primary-fg/75" : "text-muted"
                }`}
              >
                {group.items.length}
              </span>
            </button>
          );
        })}
      </div>

      {/* Bento Category Grid (All) vs Focused Icon Showcase (Single Category) */}
      {activeCategory === "All" ? (
        <div className="mt-10 grid gap-5 lg:grid-cols-12">
          {skillGroups.map((group) => {
            const isNarrow =
              categorySpanClasses[group.category] === "lg:col-span-4";
            return (
              <article
                key={group.category}
                onMouseMove={handleMouseMove}
                className={`spotlight-card shadow-premium rounded-[24px] border border-line bg-bg-alt p-6 ${
                  categorySpanClasses[group.category] ?? "lg:col-span-6"
                }`}
              >
                <div className="relative z-10 flex items-center justify-between gap-2 border-b border-line pb-4">
                  <h3 className="text-base font-bold tracking-tight text-fg">
                    {group.category}
                  </h3>
                  <span className="rounded-full border border-line bg-bg px-2.5 py-0.5 font-mono text-[10px] text-muted">
                    {group.items.length}{" "}
                    {group.items.length === 1 ? "skill" : "skills"}
                  </span>
                </div>

                <ul
                  className={`relative z-10 mt-5 grid grid-cols-1 gap-2.5 ${
                    isNarrow ? "" : "sm:grid-cols-2"
                  }`}
                >
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className="group/item flex items-center gap-3 rounded-2xl border border-line bg-bg px-3.5 py-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-fg/35 hover:shadow-sm"
                    >
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-line bg-surface text-fg transition-transform duration-200 group-hover/item:scale-110">
                        <SkillIcon name={skill} size={23} />
                      </span>
                      <span className="min-w-0 text-sm font-medium leading-snug text-fg">
                        {skill}
                      </span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      ) : (
        activeGroup && (
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {activeGroup.items.map((skill) => (
              <div
                key={skill}
                className="group shadow-premium flex flex-col items-center justify-center gap-3.5 rounded-[22px] border border-line bg-bg-alt px-4 py-7 text-center transition-all duration-300 hover:-translate-y-1.5 hover:border-fg/40"
              >
                <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-line bg-surface text-fg transition-transform duration-300 group-hover:scale-110">
                  <SkillIcon name={skill} size={32} />
                </span>
                <span className="text-sm font-semibold leading-snug text-fg">
                  {skill}
                </span>
              </div>
            ))}
          </div>
        )
      )}
    </div>
  );
}
