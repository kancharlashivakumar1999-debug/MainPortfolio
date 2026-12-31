import { type ReactNode, useEffect, useMemo, useRef, useState } from "react";
import { navItems, profile, projects } from "../data";
import {
  ArrowUpRightIcon,
  BriefcaseIcon,
  CopyIcon,
  FileTextIcon,
  MoonIcon,
  SearchIcon,
  SunIcon,
} from "./Icons";

interface CommandAction {
  id: string;
  label: string;
  group: "Navigate" | "Projects" | "Actions";
  keywords?: string;
  icon: ReactNode;
  run: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  dark: boolean;
  onClose: () => void;
  onToggleTheme: () => void;
}

export function CommandPalette({
  open,
  dark,
  onClose,
  onToggleTheme,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const actions = useMemo<CommandAction[]>(() => {
    const navActions: CommandAction[] = navItems.map((item) => ({
      id: `nav-${item.id}`,
      label: item.label,
      group: "Navigate",
      keywords: item.label,
      icon: <ArrowUpRightIcon width={14} height={14} className="text-muted" />,
      run: () => {
        document.getElementById(item.id)?.scrollIntoView({ behavior: "smooth" });
        onClose();
      },
    }));

    const projectActions: CommandAction[] = projects.map((project) => ({
      id: `proj-${project.id}`,
      label: `${project.name} — ${project.subtitle}`,
      group: "Projects",
      keywords: `${project.name} ${project.subtitle} ${project.stack.join(" ")}`,
      icon: <BriefcaseIcon width={14} height={14} className="text-muted" />,
      run: () => {
        document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
        onClose();
      },
    }));

    const quick: CommandAction[] = [
      {
        id: "theme",
        label: dark ? "Switch to light mode" : "Switch to dark mode",
        group: "Actions",
        keywords: "dark light theme mode appearance",
        icon: dark ? (
          <SunIcon width={14} height={14} className="text-muted" />
        ) : (
          <MoonIcon width={14} height={14} className="text-muted" />
        ),
        run: () => {
          onToggleTheme();
          onClose();
        },
      },
      {
        id: "resume",
        label: "Download resume (PDF)",
        group: "Actions",
        keywords: "cv pdf download resume",
        icon: <FileTextIcon width={14} height={14} className="text-muted" />,
        run: () => {
          const a = document.createElement("a");
          a.href = profile.resume;
          a.download = profile.resumeDownloadName;
          a.click();
          onClose();
        },
      },
      {
        id: "email",
        label: `Copy email (${profile.email})`,
        group: "Actions",
        keywords: "copy email mail contact",
        icon: <CopyIcon width={14} height={14} className="text-muted" />,
        run: () => {
          navigator.clipboard?.writeText(profile.email).catch(() => {});
          onClose();
        },
      },
    ];

    return [...navActions, ...projectActions, ...quick];
  }, [dark, onClose, onToggleTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q) ||
        (a.keywords?.toLowerCase().includes(q) ?? false)
    );
  }, [actions, query]);

  useEffect(() => {
    if (!open) {
      setQuery("");
      setActiveIndex(0);
      return;
    }
    const prevFocus = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.setTimeout(() => inputRef.current?.focus(), 0);
    return () => {
      document.body.style.overflow = prevOverflow;
      prevFocus?.focus();
    };
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  if (!open) return null;

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Escape") {
      e.preventDefault();
      onClose();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) =>
        filtered.length ? (i - 1 + filtered.length) % filtered.length : 0
      );
    } else if (e.key === "Enter" && filtered[activeIndex]) {
      e.preventDefault();
      filtered[activeIndex].run();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/65 px-4 pt-[12vh] backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      onKeyDown={handleKeyDown}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        className="shadow-premium w-full max-w-lg overflow-hidden rounded-2xl border border-line bg-bg"
      >
        <div className="flex items-center gap-3 border-b border-line px-4 py-3.5">
          <SearchIcon width={16} height={16} className="shrink-0 text-muted" />
          <input
            ref={inputRef}
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-controls="cmd-list"
            aria-autocomplete="list"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to section, project, or action..."
            className="w-full bg-transparent text-sm text-fg placeholder:text-muted focus:outline-none"
          />
          <kbd className="rounded border border-line bg-surface px-1.5 py-0.5 font-mono text-[10px] text-muted">
            ESC
          </kbd>
        </div>

        <ul
          id="cmd-list"
          role="listbox"
          className="thin-scroll max-h-80 overflow-y-auto p-2"
        >
          {filtered.length === 0 ? (
            <li className="px-3 py-6 text-center text-xs text-muted">
              No matches found.
            </li>
          ) : (
            filtered.map((item, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <li key={item.id} role="option" aria-selected={isSelected}>
                  <button
                    type="button"
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => item.run()}
                    className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors cursor-pointer ${
                      isSelected ? "bg-surface text-fg" : "text-muted hover:text-fg"
                    }`}
                  >
                    <span className="flex items-center gap-3 min-w-0">
                      {item.icon}
                      <span className="truncate font-medium">{item.label}</span>
                    </span>
                    <span className="shrink-0 font-mono text-[10px] uppercase tracking-wider text-muted">
                      {item.group}
                    </span>
                  </button>
                </li>
              );
            })
          )}
        </ul>

        <div className="flex items-center justify-between border-t border-line bg-bg-alt px-4 py-2 font-mono text-[10px] text-muted">
          <span>↑↓ Navigate · ↵ Open · ESC Close</span>
          <span>Quick Jump</span>
        </div>
      </div>
    </div>
  );
}
