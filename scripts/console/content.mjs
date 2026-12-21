// Everything the profile README says lives here.
// Edit this file; the GitHub Action re-renders README.md and the SVGs.

export const profile = {
  name: 'Matheus Altrão',
  kicker: 'Três Lagoas, Brazil. Five years shipping production web.',
  role: 'Full stack & AI engineer.',
  pitch: 'I build payment checkouts that convert, and the AI tooling engineers use every day. Measure before you believe.',
  gauge: { value: 85, suffix: '%+', label: 'checkout conversion' },
};

export const links = [
  { label: 'LinkedIn', sub: 'matheus-altrao', href: 'https://www.linkedin.com/in/matheus-altrao/' },
  { label: 'Website', sub: 'matheusaltrao.com', href: 'https://matheusaltrao.com' },
  { label: 'Email', sub: 'Say hi', href: 'mailto:matheusaltrao2@gmail.com' },
  { label: 'Repositories', sub: 'Code and experiments', href: 'https://github.com/MatheusAltrao?tab=repositories' },
];

export const metrics = {
  title: 'Numbers I can defend',
  sub: 'Measured in production, not in a demo.',
  items: [
    { value: '−46%', label: 'Mobile LCP', desc: 'Payments checkout on Next.js 16, React 19 and a BFF with oRPC.' },
    { value: '85%+', label: 'Checkout conversion', desc: 'A/B tests end to end, Pix installments to save refused cards.' },
    { value: '−90%', label: 'Translation cost', desc: 'AI translation for a platform in Portuguese, English and Spanish.' },
    { value: '130 ms', label: 'Faster per request', desc: 'International contract API serving 127 countries.' },
  ],
};

export const ai = {
  title: 'AI that works outside the demo',
  points: [
    'RAG in Python served as an MCP server, queried by Claude Code from any repository.',
    'Multi-agent orchestration: subagents for back-end, front-end, security, tests and browser, routed to a model by cost and risk.',
    'Agent and MCP security: scopes, prompt injection, tool poisoning and PII redaction in logs.',
  ],
  chart: {
    title: 'Retrieval accuracy on a golden set',
    note: '4,686 engineering docs, judged by an LLM. The simpler one won and shipped.',
    bars: [
      { label: 'BM25', value: 92, win: true },
      { label: 'Hybrid search', value: 84 },
    ],
  },
};

// start/end as YYYY-MM; end null means "now". lane 0 is the main line.
export const experience = {
  title: 'Where I have worked',
  from: '2022-01',
  to: '2027-01',
  now: '2026-12',
  roles: [
    { org: 'Freelance', role: 'Web developer', start: '2022-01', end: '2023-03', lane: 0 },
    { org: 'YOUDevelop', role: 'Full stack developer', start: '2023-03', end: '2024-07', lane: 0 },
    { org: 'Abix', role: 'UI designer', start: '2024-01', end: '2024-04', lane: 1 },
    { org: 'Full Stack Club', role: 'React & Next.js instructor', start: '2024-06', end: '2025-02', lane: 1 },
    { org: 'CASACOR', role: 'Front-end developer', start: '2024-10', end: '2025-06', lane: 0 },
    { org: 'Play55', role: 'Head of front-end', start: '2025-05', end: '2025-10', lane: 1 },
    { org: 'Cakto', role: 'Senior full stack developer', start: '2025-10', end: null, lane: 0 },
  ],
  highlights: [
    { org: 'Cakto', text: 'Checkout, payments with Cielo, EBANX, PayPal and Pagaleve, observability and AI tooling. Top squad delivery in every sprint from S23 to S28.' },
    { org: 'Play55', text: 'Led front-end architecture, code review and mentoring. Gamified products in Vue and Nuxt.' },
    { org: 'CASACOR', text: 'Next.js with CSR, SSR, SSG and ISR per page, three languages, 30% faster professional search.' },
    { org: 'Full Stack Club', text: 'Mentored 100+ students; built the student system that cut manual errors by 95%.' },
  ],
};

export const stack = [
  { group: 'Front-end', items: ['TypeScript', 'React', 'Next.js', 'Vue', 'Nuxt', 'Tailwind', 'TanStack Query', 'Zustand', 'Pinia'] },
  { group: 'Back-end', items: ['Python', 'Django', 'Node.js', 'Express', 'oRPC', 'Prisma', 'Drizzle', 'Supabase', 'Firebase'] },
  { group: 'AI', items: ['Claude Code', 'MCP', 'RAG', 'BM25', 'Subagents', 'Evals'] },
  { group: 'Payments', items: ['Cielo', 'EBANX', 'PayPal', 'Pagaleve', 'Stripe', 'Pix', 'OXXO'] },
  { group: 'Quality', items: ['Jest', 'Testing Library', 'Sentry', 'Clarity', 'Core Web Vitals'] },
];

export const footer = 'Studied IT at IFMS and Front-end Engineering at FIAP. Happy to talk payments, performance and agents.';
