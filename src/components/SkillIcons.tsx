import type { SVGProps } from "react";
import {
  siClaude,
  siClickhouse,
  siCursor,
  siDotnet,
  siGithubcopilot,
  siJsonwebtokens,
  siScrumalliance,
} from "simple-icons";

interface SkillIconProps {
  name: string;
  size?: number;
  className?: string;
}

const imgIcons: Record<string, { src: string; alt: string }> = {
  Angular: { src: "/icons/angular.svg", alt: "Angular logo" },
  "Angular Signals": { src: "/icons/angular.svg", alt: "Angular Signals logo" },
  TypeScript: { src: "/icons/typescript.svg", alt: "TypeScript logo" },
  RxJS: { src: "/icons/rxjs.svg", alt: "RxJS logo" },
  HTML5: { src: "/icons/html5.svg", alt: "HTML5 logo" },
  CSS3: { src: "/icons/css3.svg", alt: "CSS3 logo" },
  "React (Basics)": { src: "/icons/react.svg", alt: "React logo" },
  "C#": { src: "/icons/csharp.svg", alt: "C# logo" },
  ".NET Core": { src: "/icons/dotnetcore.svg", alt: ".NET Core logo" },
  "ASP.NET Core": { src: "/icons/dotnetcore.svg", alt: "ASP.NET Core logo" },
  PostgreSQL: { src: "/icons/postgresql.svg", alt: "PostgreSQL logo" },
  Redis: { src: "/icons/redis.svg", alt: "Redis logo" },
  "Firebase Cloud Messaging (FCM)": {
    src: "/icons/firebase.svg",
    alt: "Firebase logo",
  },
  OpenTelemetry: {
    src: "/icons/opentelemetry.svg",
    alt: "OpenTelemetry logo",
  },
  Jasmine: { src: "/icons/jasmine.svg", alt: "Jasmine logo" },
  Git: { src: "/icons/git.svg", alt: "Git logo" },
  "Visual Studio": { src: "/icons/visualstudio.svg", alt: "Visual Studio logo" },
  "VS Code": { src: "/icons/vscode.svg", alt: "VS Code logo" },
};

function BrandPath({
  path,
  color,
  size,
  title,
  className = "",
}: {
  path: string;
  color: string;
  size: number;
  title: string;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={color}
      role="img"
      aria-label={title}
      className={`shrink-0 ${className}`}
    >
      <path d={path} />
    </svg>
  );
}

const strokeBase = (size: number): SVGProps<SVGSVGElement> => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
});

function ConceptIcon({ name, size }: { name: string; size: number }) {
  switch (name) {
    case "Forms":
      return (
        <svg {...strokeBase(size)}>
          <rect x="4" y="3" width="16" height="18" rx="2" />
          <path d="M8 8h8M8 12h8M8 16h5" />
        </svg>
      );
    case "Web API":
    case "Minimal APIs":
      return (
        <svg {...strokeBase(size)}>
          <path d="m7 8-4 4 4 4M17 8l4 4-4 4M14 4l-4 16" />
        </svg>
      );
    case "Entity Framework Core":
    case "Dapper":
      return (
        <svg {...strokeBase(size)}>
          <ellipse cx="12" cy="5" rx="8" ry="3" />
          <path d="M4 5v6c0 1.66 3.58 3 8 3s8-1.34 8-3V5M4 11v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6" />
        </svg>
      );
    case "ADO.NET":
    case "pgAdmin":
      return (
        <svg {...strokeBase(size)}>
          <ellipse cx="12" cy="6" rx="7" ry="3" />
          <path d="M5 6v6c0 1.66 3.13 3 7 3s7-1.34 7-3V6" />
          <path d="M8 18h8M12 15v6" />
        </svg>
      );
    case "Middleware":
      return (
        <svg {...strokeBase(size)}>
          <path d="m12 2 9 5-9 5-9-5 9-5Z" />
          <path d="m3 12 9 5 9-5M3 17l9 5 9-5" />
        </svg>
      );
    case "Dependency Injection":
    case "Repository Pattern":
      return (
        <svg {...strokeBase(size)}>
          <circle cx="12" cy="5" r="2.5" />
          <circle cx="6" cy="18" r="2.5" />
          <circle cx="18" cy="18" r="2.5" />
          <path d="M10.7 7.2 7.3 15.8M13.3 7.2l3.4 8.6M8.5 18h7" />
        </svg>
      );
    case "LINQ":
      return (
        <svg {...strokeBase(size)}>
          <path d="M3 5h18l-7 8v6l-4-2v-4L3 5Z" />
        </svg>
      );
    case "SQL":
      return (
        <svg {...strokeBase(size)}>
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <path d="M3 10h18M9 10v10M15 10v10" />
        </svg>
      );
    case "Query Optimization":
    case "API Optimization":
    case "Triggers":
      return (
        <svg {...strokeBase(size)}>
          <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" />
        </svg>
      );
    case "Indexing":
    case "Functions":
    case "Stored Procedures":
      return (
        <svg {...strokeBase(size)}>
          <path d="M4 6h10M4 12h16M4 18h7" />
          <circle cx="18" cy="6" r="2.5" />
          <path d="m20 8 1.5 1.5" />
        </svg>
      );
    case "Server-Side Pagination":
      return (
        <svg {...strokeBase(size)}>
          <rect x="3" y="5" width="4" height="14" rx="1" />
          <rect x="10" y="5" width="4" height="14" rx="1" />
          <rect x="17" y="5" width="4" height="14" rx="1" />
        </svg>
      );
    case "Row-Level Security":
    case "Role-Based Access Control (RBAC)":
    case "Multi-Tenant Security":
    case "RS256":
      return (
        <svg {...strokeBase(size)}>
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      );
    case "In-Memory Caching":
    case "Distributed Caching":
      return (
        <svg {...strokeBase(size)}>
          <rect x="3" y="4" width="18" height="6" rx="1.5" />
          <rect x="3" y="14" width="18" height="6" rx="1.5" />
          <path d="M7 7h.01M7 17h.01M12 10v4" />
        </svg>
      );
    case "Cashfree":
    case "Easebuzz":
    case "Payment Gateway APIs":
      return (
        <svg {...strokeBase(size)}>
          <rect x="2" y="5" width="20" height="14" rx="2" />
          <path d="M2 10h20M6 15h4" />
        </svg>
      );
    case "Power Automate":
    case "Cloud Flows (Automated, Instant, Scheduled)":
    case "Condition-Based Automation":
      return (
        <svg {...strokeBase(size)}>
          <path d="m13 2-8 11h6l-1 9 9-12h-6l0-8Z" />
        </svg>
      );
    case "SharePoint Integration":
    case "Dynamic Content":
      return (
        <svg {...strokeBase(size)}>
          <path d="M4 7h16v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7Z" />
          <path d="M9 3h6l2 4H7l2-4Z" />
        </svg>
      );
    case "Approval Workflows":
    case "Unit Testing":
      return (
        <svg {...strokeBase(size)}>
          <circle cx="12" cy="12" r="9" />
          <path d="m8.5 12.5 2.5 2.5 4.5-5" />
        </svg>
      );
    case "Email Notifications":
      return (
        <svg {...strokeBase(size)}>
          <rect x="2" y="4" width="20" height="16" rx="2" />
          <path d="m22 7-10 6L2 7" />
        </svg>
      );
    case "Large Language Models (LLMs)":
    case "Retrieval-Augmented Generation (RAG)":
    case "Prompt Engineering":
    case "AI Integration Concepts":
    case "ChatGPT":
    case "Augment":
    case "AI-Assisted Coding":
    case "Code Generation":
      return (
        <svg {...strokeBase(size)}>
          <path d="M12 3 9.8 8.8 4 11l5.8 2.2L12 19l2.2-5.8L20 11l-5.8-2.2L12 3Z" />
        </svg>
      );
    case "LLM Embeddings":
    case "Semantic Search":
    case "Vector Search":
      return (
        <svg {...strokeBase(size)}>
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
      );
    case "Debugging":
    case "Code Analysis":
      return (
        <svg {...strokeBase(size)}>
          <path d="m18 16 4-4-4-4M6 8l-4 4 4 4M14.5 4l-5 16" />
        </svg>
      );
    case "Agile":
      return (
        <svg {...strokeBase(size)}>
          <path d="M21 12a9 9 0 0 1-15.4 6.4L3 16" />
          <path d="M3 12A9 9 0 0 1 18.4 5.6L21 8" />
          <path d="M3 20v-4h4M21 4v4h-4" />
        </svg>
      );
    case "SDLC":
      return (
        <svg {...strokeBase(size)}>
          <rect x="3" y="4" width="6" height="6" rx="1" />
          <rect x="15" y="4" width="6" height="6" rx="1" />
          <rect x="9" y="14" width="6" height="6" rx="1" />
          <path d="M9 7h6M6 10v7h3M18 10v7h-3" />
        </svg>
      );
    case "Code Reviews":
      return (
        <svg {...strokeBase(size)}>
          <circle cx="18" cy="18" r="3" />
          <circle cx="6" cy="6" r="3" />
          <path d="M13 6h3a2 2 0 0 1 2 2v7M6 9v12" />
        </svg>
      );
    case "SOLID Principles":
      return (
        <svg {...strokeBase(size)}>
          <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
          <path d="m3.3 7 8.7 5 8.7-5M12 22V12" />
        </svg>
      );
    case "Clean Architecture":
      return (
        <svg {...strokeBase(size)}>
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="5" />
          <circle cx="12" cy="12" r="1.5" />
        </svg>
      );
    default:
      return (
        <svg {...strokeBase(size)}>
          <rect x="4" y="4" width="16" height="16" rx="3" />
          <path d="M9 12h6" />
        </svg>
      );
  }
}

export function SkillIcon({ name, size = 24, className = "" }: SkillIconProps) {
  const asset = imgIcons[name];
  if (asset) {
    return (
      <span className="relative inline-flex items-center justify-center">
        <img
          src={asset.src}
          alt={asset.alt}
          width={size}
          height={size}
          loading="lazy"
          decoding="async"
          style={{ width: size, height: size }}
          className={`object-contain shrink-0 ${className}`}
        />
        {name === "Angular Signals" && (
          <span
            aria-hidden="true"
            className="absolute -right-1 -bottom-1 h-2.5 w-2.5 rounded-full bg-emerald-500 ring-2 ring-bg"
          />
        )}
      </span>
    );
  }

  if (name === ".NET") {
    return (
      <BrandPath
        path={siDotnet.path}
        color="#7C4DFF"
        size={size}
        title=".NET logo"
        className={className}
      />
    );
  }

  if (name === "JWT Authentication") {
    return (
      <BrandPath
        path={siJsonwebtokens.path}
        color="currentColor"
        size={size}
        title="JWT logo"
        className={className}
      />
    );
  }

  if (name === "ClickHouse") {
    return (
      <BrandPath
        path={siClickhouse.path}
        color="#EAB308"
        size={size}
        title="ClickHouse logo"
        className={className}
      />
    );
  }

  if (name === "Claude") {
    return (
      <BrandPath
        path={siClaude.path}
        color="#D97757"
        size={size}
        title="Claude logo"
        className={className}
      />
    );
  }

  if (name === "GitHub Copilot") {
    return (
      <BrandPath
        path={siGithubcopilot.path}
        color="currentColor"
        size={size}
        title="GitHub Copilot logo"
        className={className}
      />
    );
  }

  if (name === "Cursor") {
    return (
      <BrandPath
        path={siCursor.path}
        color="currentColor"
        size={size}
        title="Cursor logo"
        className={className}
      />
    );
  }

  if (name === "Scrum") {
    return (
      <BrandPath
        path={siScrumalliance.path}
        color="#009FDA"
        size={size}
        title="Scrum logo"
        className={className}
      />
    );
  }

  return <ConceptIcon name={name} size={size} />;
}

/** Curated official brand icons for the LogoLoop marquee */
export const marqueeBrandSkills: string[] = [
  "Angular",
  "TypeScript",
  "React (Basics)",
  "RxJS",
  "HTML5",
  "CSS3",
  "C#",
  ".NET",
  ".NET Core",
  "PostgreSQL",
  "Redis",
  "ClickHouse",
  "Firebase Cloud Messaging (FCM)",
  "OpenTelemetry",
  "JWT Authentication",
  "Jasmine",
  "Git",
  "Visual Studio",
  "VS Code",
  "Claude",
  "GitHub Copilot",
  "Cursor",
];

export function shortSkillLabel(name: string): string {
  switch (name) {
    case "React (Basics)":
      return "React";
    case "JWT Authentication":
      return "JWT";
    case "Firebase Cloud Messaging (FCM)":
      return "Firebase";
    default:
      return name;
  }
}
