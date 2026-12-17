import type { IconName } from "@/components/ui/icons";

export const personalInfo = {
  name: "Moisés Neto",
  email: "moisesnetored@gmail.com",
  linkedin: "https://linkedin.com/in/moisesnetouou",
  github: "https://github.com/moisesnetouou",
  blog: "https://www.deltalog.dev.br",
  cv: "/moises-neto-curriculo.pdf",
};

export const COLORS = {
  front: "#A78BFA",
  back: "#00D9FF",
  quality: "#34D399",
  infra: "#FBBF24",
  security: "#FB7185",
  ai: "#F472B6",
  process: "#B4B6BD",
} as const;

export type CareerProjectId =
  | "chatbots"
  | "data"
  | "dashboards"
  | "aiTools"
  | "mobileApps"
  | "crm"
  | "observability"
  | "servers"
  | "portals"
  | "sites"
  | "testing"
  | "internal";

export interface CareerProject {
  id: CareerProjectId;
  icon: IconName;
  color: string;
  tags: string[];
}

/** Copy (title, summary, decisions) lives in `t.career.items[id]`. */
export const careerProjects: CareerProject[] = [
  {
    id: "chatbots",
    icon: "chatbots",
    color: COLORS.ai,
    tags: [
      "React Flow",
      "Fastify",
      "PostgreSQL",
      "Web Push",
      "Blip",
      "ManyChat",
      "RD Conversas",
      "Chatwoot",
      "Flowise",
    ],
  },
  {
    id: "data",
    icon: "data",
    color: COLORS.back,
    tags: ["Node.js", "Fastify", "PostgreSQL", "Redis", "Zod", "pino"],
  },
  {
    id: "dashboards",
    icon: "dashboards",
    color: COLORS.front,
    tags: [
      "Recharts",
      "ApexCharts",
      "TanStack Query",
      "TanStack Router",
      "nuqs",
      "Zustand",
    ],
  },
  {
    id: "aiTools",
    icon: "aiTools",
    color: COLORS.ai,
    tags: ["Node.js", "Python", "Claude", "Whisper", "Embeddings"],
  },
  {
    id: "mobileApps",
    icon: "mobileApps",
    color: COLORS.front,
    tags: [
      "React Native",
      "Expo",
      "NativeWind",
      "Better Auth",
      "Jest",
      "Maestro",
    ],
  },
  {
    id: "crm",
    icon: "crm",
    color: COLORS.front,
    tags: ["Next.js", "React Query", "Zod", "Zustand", "Vitest"],
  },
  {
    id: "observability",
    icon: "observability",
    color: COLORS.infra,
    tags: [
      "OpenTelemetry",
      "Sentry",
      "GlitchTip",
      "Grafana",
      "Prometheus",
      "Tempo",
    ],
  },
  {
    id: "servers",
    icon: "servers",
    color: COLORS.infra,
    tags: ["Linux", "Docker", "Nginx", "PM2", "GitHub Actions"],
  },
  {
    id: "portals",
    icon: "portals",
    color: COLORS.front,
    tags: ["Next.js", "MSW", "Playwright", "Sentry"],
  },
  {
    id: "sites",
    icon: "sites",
    color: COLORS.front,
    tags: ["Next.js", "Prismic", "Hygraph", "Keystatic", "Markdoc"],
  },
  {
    id: "testing",
    icon: "testing",
    color: COLORS.quality,
    tags: [
      "Vitest",
      "Testing Library",
      "Playwright",
      "Maestro",
      "GitHub Actions",
    ],
  },
  {
    id: "internal",
    icon: "internal",
    color: COLORS.security,
    tags: ["Next.js", "SSO", "RBAC", "TipTap"],
  },
];

export type ExperienceStageId = "junior" | "mid" | "lead" | "engineer";

export interface ExperienceStage {
  id: ExperienceStageId;
  tools: { name: string; color: string }[];
}

const tool = (color: string, ...names: string[]) =>
  names.map((name) => ({ name, color }));

/** Oldest first. Copy lives in `t.experience.stages[id]`. */
export const experienceStages: ExperienceStage[] = [
  {
    id: "junior",
    tools: tool(
      COLORS.front,
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Chakra UI",
      "Styled Components",
    ),
  },
  {
    id: "mid",
    tools: [
      ...tool(
        COLORS.front,
        "Vite",
        "TanStack Query",
        "TanStack Router",
        "Zustand",
        "Zod",
        "Recharts",
        "Storybook",
      ),
      ...tool(COLORS.quality, "Vitest", "Playwright"),
      ...tool(COLORS.ai, "Blip", "ManyChat", "RD Conversas", "BotConversas"),
    ],
  },
  {
    id: "lead",
    tools: [
      ...tool(COLORS.process, "Code review", "Mentoria", "Scrum", "Kanban"),
      ...tool(COLORS.infra, "GitHub Actions"),
      ...tool(COLORS.process, "Documentação técnica"),
      ...tool(COLORS.ai, "Cursor"),
    ],
  },
  {
    id: "engineer",
    tools: [
      ...tool(COLORS.back, "Node.js", "Fastify", "PostgreSQL", "Redis"),
      ...tool(COLORS.front, "Expo", "React Native", "Next.js"),
      ...tool(
        COLORS.infra,
        "Docker",
        "Nginx",
        "Grafana",
        "Prometheus",
        "GlitchTip",
        "GitHub Actions",
      ),
      ...tool(COLORS.quality, "Playwright"),
      ...tool(COLORS.ai, "Claude"),
    ],
  },
];

export type StackGroupId = "front" | "back" | "quality" | "infra" | "ai";

export interface StackGroup {
  id: StackGroupId;
  color: string;
  items: string[];
}

export const stackGroups: StackGroup[] = [
  {
    id: "front",
    color: COLORS.front,
    items: [
      "TypeScript",
      "React",
      "Next.js",
      "React Native",
      "Expo",
      "TailwindCSS",
      "React Query",
      "Zustand",
    ],
  },
  {
    id: "back",
    color: COLORS.back,
    items: ["Node.js", "Fastify", "PostgreSQL", "Redis", "Prisma", "Python"],
  },
  {
    id: "quality",
    color: COLORS.quality,
    items: ["Vitest", "Testing Library", "Playwright", "Maestro"],
  },
  {
    id: "infra",
    color: COLORS.infra,
    items: [
      "Docker",
      "GitHub Actions",
      "Nginx",
      "Vercel",
      "Grafana",
      "GlitchTip",
    ],
  },
  { id: "ai", color: COLORS.ai, items: ["Claude", "Whisper", "Embeddings"] },
];

export type ToolId =
  | "zed"
  | "cursor"
  | "vscode"
  | "figma"
  | "claude"
  | "codex"
  | "opencode"
  | "orca"
  | "playwright";

export interface Tool {
  id: ToolId;
  name: string;
  kind: "editor" | "assistant";
  color: string;
  glow: string;
  /** In daily use today */
  current?: boolean;
}

export const tools: Tool[] = [
  {
    id: "zed",
    name: "Zed",
    kind: "editor",
    color: "#7FB0FF",
    glow: "rgba(127, 176, 255, 0.45)",
    current: true,
  },
  {
    id: "cursor",
    name: "Cursor",
    kind: "editor",
    color: "#E6E6E6",
    glow: "rgba(230, 230, 230, 0.25)",
  },
  {
    id: "vscode",
    name: "VS Code",
    kind: "editor",
    color: "#3EA6F2",
    glow: "rgba(62, 166, 242, 0.45)",
  },
  {
    id: "figma",
    name: "Figma",
    kind: "editor",
    color: "#FF7262",
    glow: "rgba(255, 114, 98, 0.4)",
  },
  {
    id: "claude",
    name: "Claude",
    kind: "assistant",
    color: "#E59478",
    glow: "rgba(229, 148, 120, 0.45)",
    current: true,
  },
  {
    id: "codex",
    name: "Codex",
    kind: "assistant",
    color: "#E6E6E6",
    glow: "rgba(230, 230, 230, 0.25)",
  },
  {
    id: "opencode",
    name: "OpenCode",
    kind: "assistant",
    color: "#E6E6E6",
    glow: "rgba(230, 230, 230, 0.25)",
  },
  {
    id: "orca",
    name: "Orca",
    kind: "assistant",
    color: "#C9CDD4",
    glow: "rgba(201, 205, 212, 0.25)",
  },
  {
    id: "playwright",
    name: "Playwright MCP",
    kind: "assistant",
    color: "#7AD67A",
    glow: "rgba(122, 214, 122, 0.35)",
  },
];

export interface HeroLogo {
  name: string;
  icon: IconName;
  /** Brand color shown on hover (desktop) and always on mobile */
  color: string;
}

export const heroLogos: HeroLogo[] = [
  { name: "TypeScript", icon: "typescript", color: "#3178C6" },
  { name: "React", icon: "react", color: "#61DAFB" },
  { name: "Next.js", icon: "nextjs", color: "#FFFFFF" },
  { name: "React Native", icon: "reactNative", color: "#61DAFB" },
  { name: "Node.js", icon: "nodejs", color: "#5FA04E" },
  { name: "Fastify", icon: "fastify", color: "#FFFFFF" },
  { name: "PostgreSQL", icon: "postgresql", color: "#6A8FF0" },
  { name: "Redis", icon: "redis", color: "#FF4438" },
  { name: "Docker", icon: "docker", color: "#4C9BF5" },
  { name: "GitHub Actions", icon: "githubActions", color: "#2088FF" },
  { name: "Grafana", icon: "grafana", color: "#F46800" },
  { name: "Expo", icon: "expo", color: "#FFFFFF" },
];

export const personalProject = {
  id: "deltalog",
  url: personalInfo.blog,
  host: "deltalog.dev.br",
  screenshot: "/images/projects/deltalog-home.jpg",
  tags: ["Next.js 16", "Keystatic", "Markdoc", "Shiki", "Vercel"],
};
