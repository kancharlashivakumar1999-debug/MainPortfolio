import { useCallback, useEffect, useState } from "react";
import {
  aboutPillars,
  achievements,
  certifications,
  education,
  experience,
  leadership,
  navItems,
  profile,
} from "./data";
import { Analytics } from "./components/Analytics";
import { CommandPalette } from "./components/CommandPalette";
import { ContactSection } from "./components/ContactSection";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import {
  AwardIcon,
  BriefcaseIcon,
  GraduationCapIcon,
  LayersIcon,
  ServerIcon,
  ShieldIcon,
} from "./components/Icons";
import { ProjectsSection } from "./components/ProjectsSection";
import { Section } from "./components/Section";
import { SkillsSection } from "./components/SkillsSection";

function applyTheme(isDark: boolean) {
  document.documentElement.classList.toggle("dark", isDark);
  const meta = document.getElementById("theme-color-meta");
  if (meta) meta.setAttribute("content", isDark ? "#000000" : "#ffffff");
}

function PillarIcon({ icon }: { icon: "layers" | "server" | "shield" }) {
  if (icon === "server") return <ServerIcon width={22} height={22} />;
  if (icon === "shield") return <ShieldIcon width={22} height={22} />;
  return <LayersIcon width={22} height={22} />;
}

export default function App() {
  const [dark, setDark] = useState<boolean>(() =>
    typeof document !== "undefined"
      ? document.documentElement.classList.contains("dark")
      : true
  );
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("home");

  // Sync with OS theme if user hasn't picked a preference
  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = (e: MediaQueryListEvent) => {
      try {
        if (localStorage.getItem("theme")) return;
      } catch {}
      setDark(e.matches);
      applyTheme(e.matches);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const toggleTheme = useCallback(() => {
    setDark((prev) => {
      const next = !prev;
      applyTheme(next);
      try {
        localStorage.setItem("theme", next ? "dark" : "light");
      } catch {}
      return next;
    });
  }, []);

  // Global Ctrl+K / Cmd+K shortcut
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((open) => !open);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Active navigation spy
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const elements = navItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) setActiveSection(visible[0].target.id);
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.25, 0.5] }
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Analytics />
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Header
        dark={dark}
        onToggleTheme={toggleTheme}
        onOpenPalette={() => setPaletteOpen(true)}
        activeSection={activeSection}
      />

      <main id="main-content">
        <Hero dark={dark} />

        {/* About Me */}
        <Section id="about" eyebrow="Profile" title="About Me">
          <p className="mx-auto max-w-3xl text-center text-base leading-relaxed text-muted sm:text-lg">
            {profile.about}
          </p>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {aboutPillars.map((pillar) => (
              <div
                key={pillar.title}
                className="spotlight-card shadow-premium flex flex-col items-center rounded-[20px] border border-line bg-bg-alt p-8 text-center"
              >
                <span className="relative z-10 inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-line bg-bg text-fg">
                  <PillarIcon icon={pillar.icon} />
                </span>
                <h3 className="relative z-10 mt-5 text-lg font-bold text-fg">
                  {pillar.title}
                </h3>
                <p className="relative z-10 mt-2.5 text-sm leading-relaxed text-muted">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </Section>

        {/* Skills with official brand icon marquee + Bento category showcase */}
        <Section
          id="skills"
          eyebrow="Capabilities"
          title="Skills & Stack"
          description="Official tools, frameworks, and engineering practices from enterprise full-stack delivery."
        >
          <SkillsSection />
        </Section>

        {/* Experience & Leadership */}
        <Section
          id="experience"
          eyebrow="Career"
          title="Experience"
          description="Building and optimizing production enterprise web applications."
        >
          <div className="mx-auto max-w-4xl space-y-6">
            {experience.map((job) => (
              <article
                key={`${job.company}-${job.period}`}
                className="shadow-premium rounded-[24px] border border-line bg-bg-alt p-6 sm:p-10"
              >
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line pb-6">
                  <div className="flex items-start gap-4">
                    <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-fg">
                      <BriefcaseIcon width={20} height={20} />
                    </span>
                    <div>
                      <h3 className="text-xl font-bold text-fg sm:text-2xl">
                        {job.role}
                      </h3>
                      <p className="mt-0.5 text-sm font-medium text-muted">
                        {job.company} · {job.location}
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full border border-line bg-bg px-4 py-1.5 font-mono text-xs text-fg">
                    {job.period}
                  </span>
                </div>

                <ul className="mt-6 flex flex-wrap gap-2">
                  {job.metrics.map((metric) => (
                    <li
                      key={metric}
                      className="rounded-full border border-line bg-bg px-3.5 py-1 font-mono text-xs font-medium text-fg"
                    >
                      {metric}
                    </li>
                  ))}
                </ul>

                <ul className="mt-6 space-y-3 list-disc pl-5 text-sm leading-relaxed text-fg/90 sm:text-base">
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            ))}

            {/* Leadership & Collaboration */}
            <div className="grid gap-4 sm:grid-cols-3">
              {leadership.map((item, idx) => (
                <div
                  key={item}
                  className="rounded-[20px] border border-line bg-bg-alt p-5"
                >
                  <p className="font-mono text-[10px] uppercase tracking-widest text-muted">
                    Leadership 0{idx + 1}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-fg">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </Section>

        {/* Featured Projects */}
        <Section
          id="projects"
          eyebrow="Selected Work"
          title="Featured Projects"
          description="Enterprise platforms and AI-powered applications built across the stack."
        >
          <ProjectsSection />
        </Section>

        {/* Achievements & Education */}
        <Section
          id="credentials"
          eyebrow="Recognition"
          title="Achievements & Education"
        >
          <div className="grid gap-6 md:grid-cols-3">
            {achievements.map((item) => (
              <div
                key={item.title}
                className="shadow-premium rounded-[20px] border border-line bg-bg-alt p-7"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-line bg-bg text-fg">
                  <AwardIcon width={19} height={19} />
                </span>
                <p className="mt-4 font-mono text-[10px] uppercase tracking-widest text-muted">
                  Achievement
                </p>
                <h3 className="mt-1 text-lg font-bold text-fg">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </div>
            ))}

            {education.map((edu) => (
              <div
                key={edu.degree}
                className="shadow-premium rounded-[20px] border border-line bg-bg-alt p-7"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-line bg-bg text-fg">
                  <GraduationCapIcon width={20} height={20} />
                </span>
                <p className="mt-4 font-mono text-[10px] uppercase tracking-widest text-muted">
                  Education · {edu.year}
                </p>
                <h3 className="mt-1 text-lg font-bold text-fg">{edu.degree}</h3>
                <p className="mt-2 text-sm text-muted">{edu.institution}</p>
              </div>
            ))}
          </div>

          {certifications.length === 0 && (
            <p className="mt-6 text-center font-mono text-xs text-muted">
              No certifications listed in resume. Add any credentials inside{" "}
              <code className="text-fg">src/data.ts</code> if available.
            </p>
          )}
        </Section>

        {/* Contact */}
        <Section
          id="contact"
          eyebrow="Contact"
          title="Get In Touch"
          description="I'm always open to new opportunities and collaborations. Feel free to reach out!"
        >
          <ContactSection />
        </Section>
      </main>

      <footer className="border-t border-line py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-5 text-xs text-muted sm:flex-row sm:px-8">
          <p>
            © {new Date().getFullYear()} {profile.name} · {profile.location}
          </p>
          <p className="font-mono text-[11px]">
            Press{" "}
            <kbd className="rounded border border-line bg-bg-alt px-1.5 py-0.5 text-fg">
              Ctrl/⌘ K
            </kbd>{" "}
            for quick navigation
          </p>
        </div>
      </footer>

      <CommandPalette
        open={paletteOpen}
        dark={dark}
        onClose={() => setPaletteOpen(false)}
        onToggleTheme={toggleTheme}
      />
    </>
  );
}
