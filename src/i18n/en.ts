import type { Content } from "./dictionary";

export const en: Content = {
  meta: {
    title: "Moisés Neto | Software Engineer",
    description:
      "Software Engineer based in Manaus, Brazil. I build web and mobile apps and the APIs behind them, with TypeScript, React, Next.js, React Native and Node.js.",
    ogAlt: "Moisés Neto, Software Engineer",
  },
  nav: {
    label: "Main",
    home: "Home",
    career: "Career",
    experience: "Experience",
    personal: "Side project",
    stack: "Stack",
    contact: "Contact",
    downloadCv: "Download resume",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    sections: "Sections",
    language: "Language",
  },
  tabs: {
    label: "Sections",
    home: "Home",
    projects: "Projects",
    experience: "Experience",
    stack: "Stack",
    contact: "Contact",
  },
  hero: {
    badge: "New",
    badgeText: "Technical notes on deltalog",
    name: "Moisés Neto.",
    role: "Software Engineer.",
    subtitleBefore:
      "I build web and mobile apps and the APIs behind them, with ",
    subtitleStack: "TypeScript, React, Next.js, React Native and Node.js",
    subtitleAfter: ".",
    seeProjects: "See projects",
    downloadCv: "Download resume",
    downloadCvShort: "Resume",
    alsoLabel: "I also handle",
    also: [
      "Automated testing",
      "CI/CD and deploy",
      "Observability",
      "Security",
    ],
    worksWith: "I work with",
    startHere: "Where to start",
    shortcuts: {
      career: {
        title: "Projects across my career",
        description: "Chatbots, data, dashboards, apps and more",
      },
      experience: {
        title: "Experience",
        description: "Four stages at the same company",
      },
      stack: {
        title: "Stack",
        description: "Technologies by area and my setup",
      },
    },
  },
  career: {
    heading: "Projects across my career",
    previous: "Previous",
    next: "Next",
    decisions: "Technical decisions",
    items: {
      chatbots: {
        title: "Chatbots and customer service",
        summary:
          "An omnichannel service platform built from scratch, plus flows in off-the-shelf tools.",
        decisions: [
          "Visual flow builder in React Flow, with block-by-block validation, subflows and version rollback",
          "Native runtime and channels in Fastify: webchat, WhatsApp Cloud API, Instagram, Messenger, Telegram and email",
          "Agent desk as a PWA with Web Push, queues and intent detection by a local AI model",
          "Flows and maintenance in Blip, ManyChat, RD Conversas, BotConversas and Typebot",
        ],
      },
      data: {
        title: "Data analysis platforms",
        summary:
          "Collecting and querying customer service data, with fast reads over aggregates.",
        decisions: [
          "Scheduled collection into PostgreSQL instead of direct reads from the external API: the main screen went from minutes to 0.2 s",
          "Daily facts in Redis with the window summed at read time: 7 days in 40 ms",
          "Fastify API with 45 routes validated by Zod, OpenAPI and server-side aggregation",
        ],
      },
      dashboards: {
        title: "Full dashboards",
        summary: "KPI dashboards for sales, support and the network.",
        decisions: [
          "Charts loaded on demand, which cut the initial bundle from 410 KB to 310 KB",
          "Filters synced with the URL through nuqs, plus saved filters per user",
          "Heatmap, ranking, event history, a public status page and CSV export",
        ],
      },
      aiTools: {
        title: "Internal AI tools",
        summary:
          "Scripts and CLIs that automate the analysis of support tickets and call audio.",
        decisions: [
          "CLI that analyzes tickets in batches of about 15 per call, to avoid hallucination, and builds a consolidated report",
          "Audio transcription with Whisper and semantic search over embeddings",
          "271 conversations analyzed for less than US$ 5 in tokens",
        ],
      },
      mobileApps: {
        title: "iOS and Android apps",
        summary:
          "React Native apps with Expo, with a design system, authentication and store releases.",
        decisions: [
          "Design system coming from Figma, built with NativeWind",
          "Passkey and biometrics with Better Auth, with centralized session and status-based access",
          "Forced updates driven by a minimum version from the API, builds on TestFlight and Play, E2E with Maestro",
        ],
      },
      crm: {
        title: "CRMs",
        summary: "Custom sales and relationship systems for the sales team.",
        decisions: [
          "Editable content layer in the style of a headless CMS: text and blocks change without a new deploy",
          "Lead, team, ranking and referral management with role-based permissions",
          "Server state with React Query and API contracts validated with Zod",
        ],
      },
      observability: {
        title: "Observability",
        summary:
          "Errors, traces and metrics in production, with alerts before users complain.",
        decisions: [
          "Traces for every request with OpenTelemetry and Tempo, with x-trace-id in the response and in the log",
          "Low-cardinality metrics with prom-client and Prometheus, and dashboards in Grafana",
          "Self-hosted GlitchTip with the Sentry SDK in 6 systems, and a fix accepted upstream in the open source project",
        ],
      },
      servers: {
        title: "Servers and deploy",
        summary:
          "Linux servers with Docker, a reverse proxy and managed processes.",
        decisions: [
          "Ubuntu with Docker Compose, Nginx as a reverse proxy with TLS and PM2 for the Node processes",
          "Persistent Redis in a container, daily backups and 2FA on access",
          "Automated deploy, with the API released before the front end",
        ],
      },
      portals: {
        title: "Customer portals",
        summary:
          "Web self-service for broadband customers: sign-up, travel notice, support and chat.",
        decisions: [
          "Next.js 16 with API mocks in MSW so the front end moves without waiting for the back end",
          "Unit tests in 4 parallel jobs and E2E with Playwright",
        ],
      },
      sites: {
        title: "Company websites",
        summary:
          "Static sites with SEO handled in code and content the team can edit.",
        decisions: [
          "Static pages in Next.js with content from a headless CMS",
          "Metadata, sitemap and share images generated in code",
          "Content versioned in Git with Keystatic and Markdoc, published through pull requests",
        ],
      },
      testing: {
        title: "Testing and continuous delivery",
        summary: "Tests and checks running on every pull request.",
        decisions: [
          "Vitest and Testing Library for components, Playwright and MSW for full flows",
          "CI in parallel jobs: lint, types, unit tests, build and E2E",
          "Dependency audit that blocks high-severity vulnerabilities in the pipeline",
        ],
      },
      internal: {
        title: "Internal systems",
        summary:
          "Internal platforms with role-based access and privacy designed in from the start.",
        decisions: [
          "Anonymous reporting with follow-up by protocol number and PIN, without identifying the reporter",
          "SSO, a role-based permission matrix and audit export",
          "Pseudonymization with HMAC-SHA256 and personal data filtering in logs and traces",
        ],
      },
    },
  },
  experience: {
    heading: "Experience",
    subtitle: "Four stages at the same company. Click each one to see details.",
    subtitleTouch:
      "Four stages at the same company. Tap each one to see details.",
    role: "Software Engineer",
    company: "Grupo Click IP",
    location: "Manaus and remote",
    period: "Jul 2021 to present",
    stagesLabel: "Stages in the role",
    tools: "Tools",
    stages: {
      junior: {
        period: "Jul 2021 to Sep 2022",
        title: "Junior Front-end Developer",
        lead: "I joined the team to build the interfaces of the internal systems.",
        bullets: [
          "Screens and components in React and Next.js",
          "Integration with the team's REST APIs",
        ],
      },
      mid: {
        period: "Oct 2022 to Sep 2025",
        title: "Mid-level Front-end Developer",
        lead: "I chose stack and architecture and owned whole systems on the front end.",
        bullets: [
          "Network events dashboard, with a public status page",
          "Leads and referrals platform and an equipment documentation base",
          "Customer notifications platform, from the first commit",
          "Mentoring junior developers and component documentation that became an internal reference",
          "Chatbot flows and service flowcharts in Blip, ManyChat, RD Conversas and BotConversas",
        ],
      },
      lead: {
        period: "Jan to Apr 2026",
        title: "Tech Lead (temporary)",
        lead: "Technical leadership of a cross-functional team for four months.",
        bullets: [
          "Set the stack, architecture patterns and quality criteria for the projects",
          "Worked closely with two developers",
          "Standardized pull request reviews, a practice that stayed after the period",
        ],
      },
      engineer: {
        period: "Sep 2025 to present",
        title: "Software Engineer",
        lead: "I work across web, mobile, APIs, data and infrastructure, and decide the stack and patterns of the projects.",
        bullets: [
          "iOS and Android app in Expo, with passkey, biometrics and store releases",
          "Fastify API and data collection in PostgreSQL for customer service monitoring",
          "Observability with Grafana, Tempo and Prometheus, and self-hosted error tracking with GlitchTip",
          "Deploy to our own server with Docker, Nginx and PM2, and CI that tests before releasing",
        ],
      },
    },
    toolLabels: {
      Mentoria: "Mentoring",
      "Documentação técnica": "Technical writing",
    },
  },
  personal: {
    heading: "Side projects",
    subtitle: "Built and maintained outside of work.",
    status: "Live since Aug 2026",
    description:
      "A technical blog where every post is a file in Git. The editing interface opens the pull request, so there is no database and no paid CMS.",
    bullets: [
      "Publishing a post opens a pull request on the content branch",
      "Search and filters work with JavaScript turned off",
      "Icons and share images generated in code",
    ],
    openSite: "Open the site",
    screenshotAlt: "deltalog home page",
  },
  stack: {
    heading: "Stack",
    subtitle: "Technologies I use in my projects, by area.",
    groupsLabel: "Technologies by area",
    groups: {
      front: "Front end",
      back: "Back end",
      quality: "Quality",
      infra: "Infra and observability",
      ai: "AI",
    },
    envHeading: "My setup",
    envSubtitle: "Editors and AI assistants I use to work.",
    editors: "Editors and design",
    assistants: "AI assistants",
    current: "using now",
    currentLegend: "Using now",
    tools: {
      zed: "editor",
      cursor: "AI editor",
      vscode: "editor",
      figma: "design and prototypes",
      claude: "assistant",
      codex: "coding agent",
      opencode: "coding agent",
      orca: "agent workspace",
      playwright: "browser testing",
    },
  },
  contact: {
    heading: "Hiring or have a project? Let's talk.",
    email: "Send an email",
    linkedin: "LinkedIn",
    downloadCv: "Download resume",
    rows: {
      linkedin: {
        title: "LinkedIn",
        description: "Profile and work history",
      },
      github: { title: "GitHub", description: "Code and open projects" },
      blog: { title: "deltalog", description: "Technical notes" },
      cv: "Download resume",
    },
  },
  footer: {
    tagline:
      "Software Engineer in Manaus. This site is built with Next.js, TypeScript and Tailwind.",
    navigation: "Navigation",
    contact: "Contact",
    others: "More",
    email: "Email",
    cv: "Resume",
  },
  consent: {
    message: "This site uses cookies to understand how people use the page.",
    accept: "Accept",
    reject: "Decline",
  },
};
