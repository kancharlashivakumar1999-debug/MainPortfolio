import { type ReactNode, useEffect, useRef } from "react";

interface SectionProps {
  id: string;
  eyebrow?: string;
  title: string;
  description?: string;
  children: ReactNode;
}

export function Section({
  id,
  eyebrow,
  title,
  description,
  children,
}: SectionProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || typeof IntersectionObserver === "undefined") {
      el.classList.add("in");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            observer.disconnect();
            break;
          }
        }
      },
      { rootMargin: "0px 0px -60px 0px", threshold: 0.05 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id={id}
      ref={ref}
      aria-labelledby={`${id}-heading`}
      className="reveal border-t border-line py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          {eyebrow && (
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-muted">
              {eyebrow}
            </p>
          )}
          <h2
            id={`${id}-heading`}
            className="heading-gradient mt-2 text-3xl font-extrabold tracking-tight sm:text-5xl pb-1"
          >
            {title}
          </h2>
          {description && (
            <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
              {description}
            </p>
          )}
        </div>

        <div className="mt-12 sm:mt-16">{children}</div>
      </div>
    </section>
  );
}
