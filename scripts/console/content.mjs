// Everything the profile README says lives here.
// Edit this file, then run: node scripts/console/render.mjs

export const profile = {
  name: 'MATHEUS ALTRÃO',
  user: 'MatheusAltrao',
  prompt: [
    'full stack & ai engineer · agentic ai · rag · mcp',
    '5 years shipping web · payments & web performance',
    'measure before you believe: ai that works outside the demo',
  ],
  alt: 'Matheus Altrão. Full stack & AI engineer: agentic AI, RAG, MCP. 5 years shipping web, focused on payments and web performance.',
};

export const links = [
  { label: 'LinkedIn', sub: 'in/matheus-altrao', href: 'https://www.linkedin.com/in/matheus-altrao/' },
  { label: 'Website', sub: 'matheusaltrao.com', href: 'https://matheusaltrao.com' },
  { label: 'Email', sub: 'matheusaltrao2@gmail.com', href: 'mailto:matheusaltrao2@gmail.com' },
  { label: 'Repos', sub: 'github.com/MatheusAltrao', href: 'https://github.com/MatheusAltrao?tab=repositories' },
];

export const ai = {
  title: 'ai/engineering',
  meta: 'rag · mcp · agents',
  lead: 'AI applied to engineering, held to the same bar as production code: golden sets, LLM as judge, numbers and trade-offs.',
  terminal: [
    { cmd: '$ eval --golden-set eng-docs --judge llm', note: '# 4,686 engineering docs' },
    { out: 'bm25: 92% · hybrid: 84%  -> shipped bm25 behind MCP', ok: true },
    { cmd: '$ claude --mcp eng-rag "how do we retry a refused card?"', note: '# any repo' },
  ],
  bullets: [
    'RAG in Python exposed as an MCP server, queried by Claude Code from any repository',
    'Multi-agent orchestration: back-end, front-end, security, test and browser subagents,',
    '  skills, hooks and model routing by cost and risk',
    'Agent & MCP security: scopes, prompt injection, tool poisoning, PII redaction in logs',
  ],
};

export const impact = [
  { title: '-46% mobile LCP on a payments checkout', desc: 'Next.js 16, React 19, Turborepo and a BFF with oRPC, with LCP and CLS elements tracked in Clarity.' },
  { title: 'Checkout conversion above 85%', desc: 'A/B tests end to end, Pix installments to recover refused cards, OXXO reminders, exit-intent coupon.' },
  { title: '-90% cost on external translation services', desc: 'AI translation for a platform in PT, EN and ES, plus dynamic sitemaps and JSON-LD for SEO.' },
  { title: '~130 ms faster per request, 127 countries', desc: 'International contract API, Sentry sized for the free tier, payment attempts tracked by method.' },
];

export const experience = [
  { when: '2025 → now', role: 'Senior Full Stack Developer', org: 'Cakto', desc: 'Checkout, payments (Cielo, EBANX, PayPal, Pagaleve), observability, AI tooling. Top squad delivery S23–S28.' },
  { when: '2025', role: 'Head of Front-End', org: 'Play55', desc: 'Architecture, code review, mentoring. Gamified products in Vue/Nuxt, Core Web Vitals, Turnstile.' },
  { when: '2024 → 25', role: 'Front-end Developer', org: 'CASACOR', desc: 'Next.js with CSR/SSR/SSG/ISR, next-intl in 3 languages, 30% faster professional search.' },
  { when: '2024 → 25', role: 'React & Next.js Instructor', org: 'Full Stack Club', desc: '100+ students mentored; Node/Express student system that cut manual errors by 95%.' },
  { when: '2022 → 24', role: 'Full Stack / UI', org: 'Freelance', desc: 'Next.js, Firebase, Supabase, Stripe/Kiwify webhooks; dashboards designed in Figma.' },
];

export const stack = [
  { k: 'front', v: 'TypeScript · React · Next.js · Vue · Nuxt · Tailwind · TanStack Query · Zustand · Pinia' },
  { k: 'back', v: 'Python · Django · Node.js · Express · oRPC · Prisma · Drizzle · Supabase · Firebase' },
  { k: 'ai', v: 'Claude Code · MCP · RAG · BM25 · multi-agent · evals with golden sets' },
  { k: 'payments', v: 'Cielo · EBANX · PayPal · Pagaleve · Stripe · Pix · OXXO · multi-currency' },
  { k: 'quality', v: 'Jest · React Testing Library · Sentry · Clarity · Core Web Vitals · A/B tests' },
  { k: 'edu', v: 'IFMS (IT tech + Systems Analysis) · postgrad Front-end Engineering @ FIAP' },
];
