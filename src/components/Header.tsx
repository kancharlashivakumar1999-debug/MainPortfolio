import { useEffect, useState } from "react";
import { navItems, profile } from "../data";
import { CloseIcon, MenuIcon, MoonIcon, SearchIcon, SunIcon } from "./Icons";

interface HeaderProps {
  dark: boolean;
  onToggleTheme: () => void;
  onOpenPalette: () => void;
  activeSection: string;
}

export function Header({
  dark,
  onToggleTheme,
  onOpenPalette,
  activeSection,
}: HeaderProps) {
  const [progress, setProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [shortcutLabel, setShortcutLabel] = useState("Ctrl+K");

  useEffect(() => {
    if (
      typeof navigator !== "undefined" &&
      /Mac|iPhone|iPad/i.test(navigator.platform)
    ) {
      setShortcutLabel("⌘K");
    }
  }, []);

  useEffect(() => {
    let rafId = 0;
    const update = () => {
      const top = window.scrollY;
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(total > 0 ? Math.min(Math.max(top / total, 0), 1) : 0);
    };
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line bg-glass backdrop-blur-xl transition-colors duration-300">
      {/* Subtle monochrome scroll progress hairline */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-fg"
        style={{ transform: `scaleX(${progress})` }}
      />

      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <a
          href="#home"
          className="text-xl font-bold tracking-tight text-fg whitespace-nowrap"
        >
          {profile.brandMark}
          <span className="text-muted">.</span>
        </a>

        {/* Desktop nav */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-1">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? "location" : undefined}
                className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-fg text-bg"
                    : "text-muted hover:text-fg hover:bg-surface"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Open command palette"
            className="inline-flex h-10 items-center gap-2 rounded-xl border border-line bg-bg-alt px-3 text-xs font-medium text-muted transition-all hover:border-fg/40 hover:text-fg cursor-pointer"
          >
            <SearchIcon width={15} height={15} />
            <kbd className="hidden sm:inline font-mono text-[10px] text-fg">
              {shortcutLabel}
            </kbd>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
            title={dark ? "Switch to light mode" : "Switch to dark mode"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-bg-alt text-fg transition-all hover:-translate-y-0.5 hover:bg-fg hover:text-bg cursor-pointer"
          >
            {dark ? <SunIcon width={17} height={17} /> : <MoonIcon width={17} height={17} />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-bg-alt text-fg md:hidden cursor-pointer"
          >
            {mobileOpen ? <CloseIcon width={18} height={18} /> : <MenuIcon width={18} height={18} />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="border-t border-line bg-bg px-5 py-4 md:hidden"
        >
          <ul className="space-y-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => setMobileOpen(false)}
                    className={`block rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                      isActive ? "bg-fg text-bg" : "text-muted hover:bg-surface hover:text-fg"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
