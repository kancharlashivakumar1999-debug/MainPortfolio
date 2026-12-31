/**
 * SINGLE SOURCE OF TRUTH — ALL CONTENT FROM
 * Shivakumar_Kancharla_Software_Engineer New.pdf
 * ---------------------------------------------------------------------------
 * Nothing has been invented. Empty URLs (LinkedIn profile URL, GitHub URL,
 * project live/repo links) are intentionally left blank because they were not
 * present in the resume PDF.
 */

export type AnalyticsProvider = "none" | "plausible" | "umami" | "vercel";
export type ContactProvider = "none" | "formspree" | "web3forms" | "netlify";

export interface SiteConfig {
  siteUrl: string;
  ogImage: string;
  analytics: {
    provider: AnalyticsProvider;
    plausibleDomain?: string;
    umamiWebsiteId?: string;
    umamiScriptSrc?: string;
  };
  contactForm: {
    provider: ContactProvider;
    formspreeEndpoint?: string;
    web3formsAccessKey?: string;
  };
}

export interface AboutPillar {
  title: string;
  description: string;
  icon: "layers" | "server" | "shield";
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  metrics: string[];
  points: string[];
}

export interface ProjectItem {
  id: string;
  name: string;
  subtitle: string;
  category: "Full Stack" | "Frontend" | "Automation";
  role: string;
  stack: string[];
  summary: string;
  highlights: string[];
  visualType: "erp" | "workflow" | "grid" | "analytics" | "portal";
  links: {
    live?: string;
    github?: string;
  };
}

export const siteConfig: SiteConfig = {
  siteUrl: "", // e.g. "https://shivakumar.dev"
  ogImage: "/og-image.png",
  analytics: {
    provider: "none", // "plausible" | "umami" | "vercel" | "none"
    plausibleDomain: "",
    umamiWebsiteId: "",
    umamiScriptSrc: "",
  },
  contactForm: {
    provider: "none", // "formspree" | "web3forms" | "netlify" | "none"
    formspreeEndpoint: "",
    web3formsAccessKey: "",
  },
};

export const profile = {
  name: "Shivakumar Kancharla",
  brandMark: "Shivakumar",
  initials: "SK",
  avatar: "/assests/profileImage/profile.jpg",
  role: "Full Stack Software Engineer",
  subtitle: "Angular · ASP.NET Core · PostgreSQL · React",
  experienceYears: "~4 years",
  currentCompany: "Sparity – SSR DAILII",
  currentPeriod: "Apr 2026 – Present",
  location: "Warangal, Telangana, India",
  email: "kancharlashivakumar1999@gmail.com",
  phone: "+91 7893628598",
  linkedinText: "Shivakumar Kancharla",
  linkedin: "https://www.linkedin.com/in/shivakumar-kancharla-b6b84322a/",
  github: "", // Add GitHub URL (not listed in resume)
  resume: "/resume.pdf",
  resumeDownloadName: "Shivakumar_Kancharla_Software_Engineer.pdf",
  heroSummary:
    "Full Stack Software Engineer with around 4 years of experience building scalable enterprise applications and B2B ERP platforms with Angular, ASP.NET Core, PostgreSQL, and React — plus hands-on exposure to Power Automate and Generative AI concepts.",
  about:
    "Full Stack Software Engineer with around 4 years of experience building scalable enterprise applications using Angular, ASP.NET Core, PostgreSQL, and React. Specialized in REST API development, database performance optimization, secure authentication, and enterprise ERP solutions. Hands-on exposure to Microsoft Power Automate, SharePoint integration, business process automation, and approval workflows. Knowledge of Generative AI, Large Language Models (LLMs), Retrieval-Augmented Generation (RAG), Prompt Engineering, and vector embeddings. Skilled in Clean Architecture, SOLID principles, distributed caching, and Agile development practices.",
  snapshotStats: [
    { value: "~4", label: "Years Experience" },
    { value: "30%", label: "Less Data-Entry Time" },
    { value: "40%", label: "Fewer Inconsistencies" },
    { value: "2", label: "Enterprise Roles" },
  ],
};

export const aboutPillars: AboutPillar[] = [
  {
    title: "Enterprise ERP & APIs",
    description:
      "ASP.NET Core (.NET 11), Minimal APIs, Dapper, Entity Framework Core, PostgreSQL RLS, Redis caching, ClickHouse, and OpenTelemetry tracing.",
    icon: "server",
  },
  {
    title: "Frontend Engineering",
    description:
      "Angular (v14–v17), TypeScript, RxJS, Angular Signals, React (Basics), Syncfusion EJ2 Grid, HTML5, CSS3, and responsive dashboards.",
    icon: "layers",
  },
  {
    title: "Security, Automation & AI",
    description:
      "JWT (RS256), RBAC, multi-tenant isolation, Cashfree & Easebuzz payments, Power Automate & SharePoint flows, and GenAI/RAG concepts.",
    icon: "shield",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    category: "Frontend",
    items: [
      "Angular",
      "TypeScript",
      "RxJS",
      "Angular Signals",
      "Forms",
      "HTML5",
      "CSS3",
      "React (Basics)",
    ],
  },
  {
    category: "Backend",
    items: [
      "C#",
      ".NET",
      ".NET Core",
      "ASP.NET Core",
      "Web API",
      "Minimal APIs",
      "Entity Framework Core",
      "ADO.NET",
      "Dapper",
      "Middleware",
      "Dependency Injection",
      "LINQ",
    ],
  },
  {
    category: "Database",
    items: [
      "PostgreSQL",
      "SQL",
      "Query Optimization",
      "Indexing",
      "Server-Side Pagination",
      "Triggers",
      "Functions",
      "Stored Procedures",
      "Row-Level Security",
    ],
  },
  {
    category: "Microsoft Power Platform",
    items: [
      "Power Automate",
      "Cloud Flows (Automated, Instant, Scheduled)",
      "SharePoint Integration",
      "Approval Workflows",
      "Condition-Based Automation",
      "Dynamic Content",
      "Email Notifications",
    ],
  },
  {
    category: "Generative AI & LLMs",
    items: [
      "Large Language Models (LLMs)",
      "Retrieval-Augmented Generation (RAG)",
      "Prompt Engineering",
      "LLM Embeddings",
      "Semantic Search",
      "Vector Search",
      "AI Integration Concepts",
    ],
  },
  {
    category: "AI Development Tools",
    items: [
      "Claude",
      "ChatGPT",
      "GitHub Copilot",
      "Cursor",
      "Augment",
      "AI-Assisted Coding",
      "Debugging",
      "Code Generation",
      "Code Analysis",
    ],
  },
  {
    category: "Integrations",
    items: [
      "ClickHouse",
      "Firebase Cloud Messaging (FCM)",
      "Cashfree",
      "Easebuzz",
      "Payment Gateway APIs",
    ],
  },
  {
    category: "Practices",
    items: [
      "Agile",
      "Scrum",
      "SDLC",
      "Code Reviews",
      "SOLID Principles",
      "Clean Architecture",
      "Repository Pattern",
    ],
  },
  {
    category: "Security",
    items: [
      "JWT Authentication",
      "RS256",
      "Role-Based Access Control (RBAC)",
      "Multi-Tenant Security",
    ],
  },
  {
    category: "Caching & Performance",
    items: [
      "Redis",
      "In-Memory Caching",
      "Distributed Caching",
      "API Optimization",
    ],
  },
  {
    category: "Tools",
    items: ["Git", "Visual Studio", "VS Code", "pgAdmin"],
  },
  {
    category: "Testing",
    items: ["Unit Testing", "Jasmine"],
  },
];

export const experience: ExperienceItem[] = [
  {
    role: "ASP.NET Developer",
    company: "Sparity – SSR DAILII",
    location: "Hyderabad, India",
    period: "April 2026 – Present",
    metrics: [
      ".NET 11 & Minimal APIs",
      "EF Core → Dapper migration",
      "JWT (RS256) & RLS multi-tenancy",
      "Redis · ClickHouse · OpenTelemetry",
    ],
    points: [
      "Developed and maintained scalable enterprise ERP modules using ASP.NET Core (.NET 11), Minimal APIs, Dapper, PostgreSQL, and React, following Clean Architecture, Repository Pattern, and SOLID principles.",
      "Designed and implemented RESTful APIs for Sales, Product Catalog, Route Management, Coupons, Dealer Returns, Trays Management, Payments, and other B2B business workflows.",
      "Migrated data access from Entity Framework to Dapper, optimizing SQL execution, indexing strategies, and database access patterns to improve API response times.",
      "Implemented secure authentication and authorization using JWT (RS256), Role-Based Access Control (RBAC), and PostgreSQL Row-Level Security (RLS) for multi-tenant data isolation.",
      "Developed product management features including dynamic product attributes, pricing levels, image management, and bulk data processing.",
      "Integrated Cashfree and Easebuzz payment gateways, implementing payment initiation, webhook handling, transaction verification, status updates, and reconciliation.",
      "Implemented Redis-based distributed caching and in-memory caching to improve read performance and reduce database load.",
      "Designed and optimized PostgreSQL schemas, functions, triggers, views, stored procedures, and indexes to support high-volume transactional operations.",
      "Developed background services and scheduled jobs for asynchronous business operations, bulk processing, payment reconciliation, and notifications.",
      "Implemented OpenTelemetry-based distributed tracing to monitor API requests, database operations, external dependencies, and application performance.",
      "Integrated ClickHouse for analytical and reporting workloads, enabling efficient querying and aggregation of operational data.",
      "Performed database and API performance analysis using execution plans, distributed traces, and SQL execution metrics to identify and resolve bottlenecks.",
      "Provided production support by troubleshooting and resolving critical application, database, and payment integration issues.",
      "Leveraged Generative AI-assisted development tools including ChatGPT, GitHub Copilot, Cursor, and Augment for code generation, debugging, code analysis, and development productivity.",
      "Gained hands-on exposure to Microsoft Power Automate for automating business processes, creating cloud flows, and integrating workflows with SharePoint and Microsoft Forms.",
      "Worked on exploring Power Automate integration with SSR B2B ERP workflows, enabling dynamic employee and finance approver identification, condition-based purchase request routing, automated email notifications, and multi-level approval processes.",
    ],
  },
  {
    role: "Angular / .NET Full Stack Developer",
    company: "Vividminds – Quixy",
    location: "Hyderabad, India",
    period: "March 2023 – April 2026",
    metrics: [
      "30% less data-entry time",
      "40% fewer data inconsistencies",
      "Angular v14 → v17 upgrade",
    ],
    points: [
      "Developed and maintained enterprise web applications using Angular, ASP.NET Core, and C# following scalable architecture patterns.",
      "Implemented side-panel and popup-based record creation using Syncfusion EJ2 Grid, reducing data-entry time by 30%.",
      "Implemented grid-level business validations, reducing data inconsistencies by 40%.",
      "Designed and developed RESTful APIs using ASP.NET Core and PostgreSQL to support enterprise CRUD workflows.",
      "Implemented secure API communication using JWT authentication and Role-Based Access Control (RBAC).",
      "Optimized backend performance through PostgreSQL query tuning and indexing strategies.",
      "Upgraded Angular applications from v14 to v17, improving compatibility, stability, and usability.",
      "Provided production support, resolved critical application issues, and participated in Agile ceremonies and code reviews.",
      "Utilized AI-assisted development tools to accelerate debugging, code analysis, and feature development.",
    ],
  },
];

export const projects: ProjectItem[] = [
  {
    id: "ssr-dailii",
    name: "SSR DAILII",
    subtitle: "B2B Dairy ERP Platform",
    category: "Full Stack",
    role: "Full Stack Developer",
    stack: [
      "ASP.NET Core",
      ".NET 11",
      "PostgreSQL",
      "Dapper",
      "React",
      "Redis",
      "ClickHouse",
    ],
    summary:
      "Multi-tenant B2B Dairy ERP platform supporting milk supply, distribution, dealer management, payments, reporting, and observability.",
    highlights: [
      "Contributed to the development of a B2B Dairy ERP platform supporting business operations for milk supply, distribution, dealer management, and financial workflows.",
      "Developed backend APIs and business workflows for Sales, Product Management, Route Management, Dealer Returns, Payments, Trays, Inventory, and Reporting modules.",
      "Worked on multi-tenant architecture, secure data isolation, JWT authentication, RBAC, and PostgreSQL Row-Level Security.",
      "Optimized high-volume sales and reporting queries using Dapper, PostgreSQL indexing, query execution analysis, and database performance tuning.",
      "Implemented Redis caching, background processing, scheduled jobs, and payment reconciliation workflows.",
      "Integrated ClickHouse analytics and OpenTelemetry observability to support reporting and application performance monitoring.",
      "Gained project-level exposure to Generative AI applications and enterprise AI integration concepts, including LLMs, Prompt Engineering, embeddings, and Retrieval-Augmented Generation (RAG).",
      "Explored RAG-based approaches for retrieving context-specific information from enterprise business data and enabling AI-assisted knowledge retrieval.",
    ],
    visualType: "erp",
    links: { live: "", github: "" },
  },
  {
    id: "purchase-request",
    name: "Purchase Request",
    subtitle: "Workflow Automation",
    category: "Automation",
    role: "Power Platform / Workflow Automation",
    stack: ["Power Automate", "SharePoint", "Microsoft 365"],
    summary:
      "Automated purchase request routing with condition-based cloud flows, dynamic approver lookup, multi-level approvals, and email notifications.",
    highlights: [
      "Explored and configured automated purchase request workflows using Microsoft Power Automate and SharePoint.",
      "Worked with condition-based flow execution to automate business actions based on purchase request details.",
      "Explored dynamic content retrieval for employee and manager information to support workflow routing.",
      "Worked on approval workflow configuration and automated email notifications for business process communication.",
    ],
    visualType: "workflow",
    links: { live: "", github: "" },
  },
  {
    id: "quixy",
    name: "Quixy",
    subtitle: "Low-Code / No-Code Platform",
    category: "Full Stack",
    role: "Full Stack Developer",
    stack: ["Angular", "ASP.NET Core", "PostgreSQL"],
    summary:
      "Dynamic configurable data grids and scalable REST APIs powering enterprise workflow automation and large-dataset operations.",
    highlights: [
      "Built dynamic configurable data grids supporting complex business rules and workflow automation.",
      "Developed scalable REST APIs using ASP.NET Core and PostgreSQL for enterprise data operations.",
      "Optimized grid performance for large datasets using efficient rendering, server-side pagination, and validation strategies.",
    ],
    visualType: "grid",
    links: { live: "", github: "" },
  },
  {
    id: "caddie",
    name: "Caddie",
    subtitle: "AI-Powered Assistant",
    category: "Frontend",
    role: "Frontend Developer",
    stack: ["Angular", "REST APIs"],
    summary:
      "Analytical dashboards visualizing AI-driven insights with dynamic navigation, configuration, and seamless API integration.",
    highlights: [
      "Developed analytical dashboards to visualize AI-driven insights.",
      "Implemented dynamic navigation and configuration features to enhance user interaction.",
      "Integrated frontend modules with backend APIs ensuring seamless data flow.",
    ],
    visualType: "analytics",
    links: { live: "", github: "" },
  },
  {
    id: "recruitmate",
    name: "RecruitMate",
    subtitle: "AI-Driven Job Portal",
    category: "Full Stack",
    role: "Full Stack Developer",
    stack: ["Angular", "ASP.NET Core", "PostgreSQL"],
    summary:
      "Recruitment workflow platform featuring certificate management, reporting, advanced job search, and server-side pagination.",
    highlights: [
      "Developed certificate management and report generation modules for recruitment workflows.",
      "Implemented advanced job search and workflow automation functionalities.",
      "Handled large datasets using server-side pagination, sorting, and searching for optimal performance.",
    ],
    visualType: "portal",
    links: { live: "", github: "" },
  },
];

export const achievements = [
  {
    title: "Spotlight Award",
    description:
      "Received Spotlight Award for significant contributions to feature development and platform enhancements.",
  },
  {
    title: "Grid Performance Optimization",
    description:
      "Improved grid performance for large datasets through optimized rendering and data-handling strategies.",
  },
];

export const leadership = [
  "Mentored junior developers and conducted code reviews to maintain coding standards and development quality.",
  "Coordinated with cross-functional teams to deliver sprint objectives and project milestones.",
  "Actively participated in Agile ceremonies including sprint planning, daily stand-ups, and retrospectives.",
];

export const education = [
  {
    degree: "Bachelor of Engineering – Electrical Engineering",
    institution: "Vagdevi College of Engineering",
    year: "2022",
  },
];

export const certifications: Array<{ title: string; issuer: string; year?: string }> = [];

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
] as const;
