import type { Content } from "./dictionary";

export const pt: Content = {
  meta: {
    title: "Moisés Neto | Engenheiro de Software",
    description:
      "Engenheiro de Software em Manaus. Desenvolvo aplicações web e mobile e as APIs por trás delas, com TypeScript, React, Next.js, React Native e Node.js.",
    ogAlt: "Moisés Neto, Engenheiro de Software",
  },
  nav: {
    label: "Principal",
    home: "Início",
    career: "Carreira",
    experience: "Experiência",
    personal: "Projeto pessoal",
    stack: "Stack",
    contact: "Contato",
    downloadCv: "Baixar currículo",
    openMenu: "Abrir menu",
    closeMenu: "Fechar menu",
    sections: "Seções",
    language: "Idioma",
  },
  tabs: {
    label: "Seções",
    home: "Início",
    projects: "Projetos",
    experience: "Experiência",
    stack: "Stack",
    contact: "Contato",
  },
  hero: {
    badge: "Novo",
    badgeText: "Notas técnicas no deltalog",
    name: "Moisés Neto.",
    role: "Engenheiro de Software.",
    subtitleBefore:
      "Desenvolvo aplicações web e mobile e as APIs por trás delas, com ",
    subtitleStack: "TypeScript, React, Next.js, React Native e Node.js",
    subtitleAfter: ".",
    seeProjects: "Ver projetos",
    downloadCv: "Baixar currículo",
    downloadCvShort: "Currículo",
    alsoLabel: "Também cuido de",
    also: [
      "Testes automatizados",
      "CI/CD e deploy",
      "Observabilidade",
      "Segurança",
    ],
    worksWith: "Trabalho com",
    startHere: "Por onde começar",
    shortcuts: {
      career: {
        title: "Projetos ao longo da carreira",
        description: "Chatbots, dados, dashboards, apps e mais",
      },
      experience: {
        title: "Experiência",
        description: "Quatro etapas na mesma empresa",
      },
      stack: {
        title: "Stack",
        description: "Tecnologias por área e meu ambiente",
      },
    },
  },
  career: {
    heading: "Projetos ao longo da carreira",
    previous: "Anterior",
    next: "Próximo",
    decisions: "Decisões técnicas",
    items: {
      chatbots: {
        title: "Chatbots e atendimento",
        summary:
          "Plataforma de atendimento omnichannel construída do zero, além de fluxos em ferramentas de mercado.",
        decisions: [
          "Construtor visual de fluxos em React Flow, com validação bloco a bloco, subfluxos e rollback de versões",
          "Runtime e canais nativos em Fastify: webchat, WhatsApp Cloud API, Instagram, Messenger, Telegram e e-mail",
          "Desk do atendente em PWA com Web Push, filas e intenções por IA local",
          "Fluxos e manutenção em Blip, ManyChat, RD Conversas, BotConversas e Typebot",
        ],
      },
      data: {
        title: "Plataformas de análise de dados",
        summary:
          "Coleta e consulta de dados do atendimento, com leitura rápida sobre dados agregados.",
        decisions: [
          "Coleta agendada em PostgreSQL no lugar de leituras diretas da API externa: a tela principal saiu de minutos para 0,2 s",
          "Fatos diários em Redis com a janela somada na leitura: 7 dias em 40 ms",
          "API em Fastify com 45 rotas validadas por Zod, OpenAPI e agregação no servidor",
        ],
      },
      dashboards: {
        title: "Dashboards completos",
        summary: "Painéis de indicadores para vendas, suporte e rede.",
        decisions: [
          "Gráficos carregados sob demanda, que cortaram o bundle inicial de 410 KB para 310 KB",
          "Filtros sincronizados com a URL via nuqs e filtros salvos por usuário",
          "Heatmap, ranking, histórico de eventos, página pública de status e exportação CSV",
        ],
      },
      aiTools: {
        title: "Ferramentas internas com IA",
        summary:
          "Scripts e CLIs que automatizam a análise de tickets e áudios do atendimento.",
        decisions: [
          "CLI que analisa tickets em lotes de cerca de 15 por chamada, para evitar alucinação, e gera relatório consolidado",
          "Transcrição de áudio com Whisper e busca semântica sobre embeddings",
          "271 atendimentos analisados por menos de US$ 5 em tokens",
        ],
      },
      mobileApps: {
        title: "Aplicativos iOS e Android",
        summary:
          "Apps em React Native com Expo, com design system, autenticação e publicação nas lojas.",
        decisions: [
          "Design system vindo do Figma, construído com NativeWind",
          "Passkey e biometria com Better Auth, com sessão e acesso por status centralizados",
          "Atualização forçada por versão mínima vinda da API, builds na TestFlight e na Play e E2E com Maestro",
        ],
      },
      crm: {
        title: "CRMs",
        summary:
          "Sistemas de vendas e relacionamento sob medida para o time comercial.",
        decisions: [
          "Camada de conteúdo editável nos moldes de um headless CMS: texto e blocos mudam sem novo deploy",
          "Gestão de leads, equipes, ranking e indicações com permissões por perfil",
          "Estado de servidor com React Query e contratos de API validados com Zod",
        ],
      },
      observability: {
        title: "Observabilidade",
        summary:
          "Erros, traces e métricas em produção, com alertas antes da reclamação do usuário.",
        decisions: [
          "Traces de todas as requisições com OpenTelemetry e Tempo, com x-trace-id na resposta e no log",
          "Métricas de baixa cardinalidade com prom-client e Prometheus, e painéis no Grafana",
          "GlitchTip próprio com Sentry SDK em 6 sistemas e uma correção aceita no projeto open source",
        ],
      },
      servers: {
        title: "Servidores e deploy",
        summary:
          "Servidores Linux com Docker, proxy reverso e processos gerenciados.",
        decisions: [
          "Ubuntu com Docker Compose, Nginx como proxy reverso com TLS e PM2 para os processos Node",
          "Redis persistente em contêiner, backups diários e 2FA no acesso",
          "Deploy automatizado, com a API publicada antes do front",
        ],
      },
      portals: {
        title: "Portais do cliente",
        summary:
          "Autoatendimento web para clientes de banda larga: cadastro, aviso de viagem, atendimento e chat.",
        decisions: [
          "Next.js 16 com mocks de API em MSW para o front avançar sem esperar o back-end",
          "Testes unitários em 4 jobs paralelos e E2E com Playwright",
        ],
      },
      sites: {
        title: "Sites institucionais",
        summary:
          "Sites estáticos com SEO tratado em código e conteúdo editável pelo time.",
        decisions: [
          "Páginas estáticas em Next.js com conteúdo vindo de CMS headless",
          "Metadados, sitemap e imagens de compartilhamento gerados por código",
          "Conteúdo versionado no Git com Keystatic e Markdoc, publicado por pull request",
        ],
      },
      testing: {
        title: "Testes e entrega contínua",
        summary: "Testes e verificações rodando a cada pull request.",
        decisions: [
          "Vitest e Testing Library nos componentes, Playwright e MSW nos fluxos completos",
          "CI em jobs paralelos: lint, tipos, unitários, build e E2E",
          "Auditoria de dependências com bloqueio de vulnerabilidade alta no pipeline",
        ],
      },
      internal: {
        title: "Sistemas internos",
        summary:
          "Plataformas internas com acesso por perfil e privacidade tratada desde o desenho.",
        decisions: [
          "Denúncia anônima com acompanhamento por protocolo e PIN, sem identificar quem denuncia",
          "SSO, matriz de permissões por perfil e exportação de auditoria",
          "Pseudonimização com HMAC-SHA256 e filtro de dados pessoais em logs e traces",
        ],
      },
    },
  },
  experience: {
    heading: "Experiência",
    subtitle:
      "Quatro etapas na mesma empresa. Clique em cada uma para ver o detalhe.",
    subtitleTouch:
      "Quatro etapas na mesma empresa. Toque em cada uma para ver o detalhe.",
    role: "Engenheiro de Software",
    company: "Grupo Click IP",
    location: "Manaus e remoto",
    period: "Jul 2021 até hoje",
    stagesLabel: "Etapas no cargo",
    tools: "Ferramentas",
    stages: {
      junior: {
        period: "Jul 2021 a Set 2022",
        title: "Desenvolvedor Front-end Júnior",
        lead: "Entrei no time para construir as interfaces dos sistemas internos.",
        bullets: [
          "Telas e componentes em React e Next.js",
          "Integração com APIs REST dos sistemas do time",
        ],
      },
      mid: {
        period: "Out 2022 a Set 2025",
        title: "Desenvolvedor Front-end Pleno",
        lead: "Escolhia stack e arquitetura e respondia por sistemas inteiros no front-end.",
        bullets: [
          "Painel de eventos de rede, com página pública de status",
          "Plataforma de leads e indicações e base de documentação de equipamentos",
          "Plataforma de notificações ao cliente, desde o primeiro commit",
          "Mentoria de desenvolvedores júnior e documentação de componentes que virou referência interna",
          "Fluxos de chatbot e fluxogramas de atendimento em Blip, ManyChat, RD Conversas e BotConversas",
        ],
      },
      lead: {
        period: "Jan a Abr 2026",
        title: "Tech Lead (temporário)",
        lead: "Liderança técnica de um time multidisciplinar por quatro meses.",
        bullets: [
          "Defini stack, padrões de arquitetura e critérios de qualidade dos projetos",
          "Acompanhei dois desenvolvedores de perto",
          "Padronizei a revisão de pull requests, prática que ficou depois do período",
        ],
      },
      engineer: {
        period: "Set 2025 até hoje",
        title: "Engenheiro de Software",
        lead: "Trabalho com web, mobile, APIs, dados e infraestrutura, e decido a stack e os padrões dos projetos.",
        bullets: [
          "App iOS e Android em Expo, com passkey, biometria e publicação nas lojas",
          "API em Fastify e coleta de dados em PostgreSQL para o monitoramento do atendimento",
          "Observabilidade com Grafana, Tempo e Prometheus, e rastreio de erros próprio com GlitchTip",
          "Deploy em servidor próprio com Docker, Nginx e PM2, e CI que testa antes de publicar",
        ],
      },
    },
  },
  personal: {
    heading: "Projetos pessoais",
    subtitle: "Feito e mantido fora do trabalho.",
    status: "No ar desde Ago/2026",
    description:
      "Blog técnico em que cada post é um arquivo no Git. A interface de edição abre o pull request, então não há banco de dados nem CMS pago.",
    bullets: [
      "Publicar um post abre um pull request na branch de conteúdo",
      "Busca e filtros funcionam com JavaScript desligado",
      "Ícones e imagens de compartilhamento gerados por código",
    ],
    openSite: "Abrir o site",
    screenshotAlt: "Página inicial do deltalog",
  },
  stack: {
    heading: "Stack",
    subtitle: "Tecnologias que uso nos projetos, por área.",
    groupsLabel: "Tecnologias por área",
    groups: {
      front: "Front-end",
      back: "Back-end",
      quality: "Qualidade",
      infra: "Infra e observabilidade",
      ai: "IA",
    },
    envHeading: "Meu ambiente",
    envSubtitle: "Editores e assistentes de IA que uso para trabalhar.",
    editors: "Editores e design",
    assistants: "Assistentes de IA",
    current: "uso hoje",
    currentLegend: "Em uso hoje",
    tools: {
      zed: "editor",
      cursor: "editor com IA",
      vscode: "editor",
      figma: "design e protótipos",
      claude: "assistente",
      codex: "agente de código",
      opencode: "agente de código",
      orca: "ambiente de agentes",
      playwright: "testes no navegador",
    },
  },
  contact: {
    heading: "Vaga ou projeto? Fale comigo.",
    email: "Enviar e-mail",
    linkedin: "LinkedIn",
    downloadCv: "Baixar currículo",
    rows: {
      linkedin: {
        title: "LinkedIn",
        description: "Perfil e histórico profissional",
      },
      github: { title: "GitHub", description: "Código e projetos abertos" },
      blog: { title: "deltalog", description: "Notas técnicas" },
      cv: "Baixar currículo",
    },
  },
  footer: {
    tagline:
      "Engenheiro de Software em Manaus. Este site é feito com Next.js, TypeScript e Tailwind.",
    navigation: "Navegação",
    contact: "Contato",
    others: "Outros",
    email: "E-mail",
    cv: "Currículo",
  },
  consent: {
    message:
      "Este site usa cookies para entender como as pessoas usam a página.",
    accept: "Aceitar",
    reject: "Recusar",
  },
};
