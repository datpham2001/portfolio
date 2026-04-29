export const NAV_LINKS = [
  { id: 'work',       label: 'work' },
  { id: 'about',      label: 'about' },
  { id: 'stack',      label: 'stack' },
  { id: 'experience', label: 'experience' },
  { id: 'projects',   label: 'projects' },
  { id: 'contact',    label: 'contact' },
];

export const TYPE_PHRASES = [
  'scalable APIs',
  'clean architecture',
  'low-latency systems',
  'great developer UX',
];

export const STACK = [
  { label: 'Go',         note: 'primary', icon: 'go/go-original.svg' },
  { label: 'TypeScript', note: 'primary', icon: 'typescript/typescript-original.svg' },
  { label: 'React',      note: 'ui',      icon: 'react/react-original.svg' },
  { label: 'Python',     note: 'tooling', icon: 'python/python-original.svg' },
  { label: 'Kubernetes', note: 'infra',   icon: 'kubernetes/kubernetes-plain.svg' },
  { label: 'PostgreSQL', note: 'data',    icon: 'postgresql/postgresql-original.svg' },
  { label: 'AWS',        note: 'cloud',   icon: 'amazonwebservices/amazonwebservices-plain-wordmark.svg' },
  { label: 'Kafka',      note: 'events',  icon: 'apachekafka/apachekafka-original.svg' },
];

export const EXPERIENCE = [
  {
    start: '2024',
    end: 'now',
    role: 'Staff Software Engineer',
    company: 'Lumina Systems',
    meta: 'Full-time · San Francisco · Hybrid',
    desc: [
      'Led architecture of multi-region Kubernetes platform serving 2M+ DAU.',
      'Reduced p99 API latency from 420ms → 38ms via adaptive caching + query tuning.',
      'Mentored 4 senior engineers across distributed systems and observability.',
    ],
    skills: ['Go', 'Kubernetes', 'Terraform', 'OpenTelemetry'],
  },
  {
    start: '2022',
    end: '2023',
    role: 'Senior Software Engineer',
    company: 'Lumina Systems',
    meta: 'Full-time · Remote',
    desc: [
      'Designed the event-streaming pipeline ingesting 50k events/sec.',
      'Drove adoption of feature-flag infra enabling zero-downtime releases.',
    ],
    skills: ['Kafka', 'Node.js', 'PostgreSQL', 'AWS'],
  },
  {
    start: '2020',
    end: '2022',
    role: 'Software Engineer II',
    company: 'Nexus Labs',
    meta: 'Full-time · New York · On-site',
    desc: [
      'Built the real-time collaboration engine for the flagship code-review product.',
      'Shipped a VS Code extension (30k+ installs) with inline AI suggestions.',
    ],
    skills: ['TypeScript', 'React', 'WebSockets', 'Docker'],
  },
  {
    start: '2018',
    end: '2020',
    role: 'Software Engineer',
    company: 'Stratum Digital',
    meta: 'Full-time · Austin · On-site',
    desc: [
      'Developed microservices for PCI-DSS Level 1 compliant payment processing.',
      'Reduced deploy cycle from 3 days → 2 hours via GitOps with ArgoCD.',
    ],
    skills: ['Python', 'FastAPI', 'Redis', 'ArgoCD'],
  },
];

function thumb(label: string, hueShift: number): string {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 320 192'>
    <defs>
      <pattern id='p${hueShift}' width='8' height='8' patternUnits='userSpaceOnUse' patternTransform='rotate(${hueShift})'>
        <line x1='0' y1='0' x2='0' y2='8' stroke='%23${hueShift > 30 ? '2a2e36' : '23262c'}' stroke-width='1'/>
      </pattern>
    </defs>
    <rect width='320' height='192' fill='%23131418'/>
    <rect width='320' height='192' fill='url(%23p${hueShift})'/>
    <text x='16' y='176' fill='%235f6268' font-family='monospace' font-size='11' letter-spacing='1'>${label}</text>
  </svg>`;
  return 'data:image/svg+xml;utf8,' + svg.replace(/\n\s*/g, '');
}

export const PROJECTS = [
  {
    id: 1,
    title: 'Lumina Cloud Orchestrator',
    desc: 'Multi-region deployment pipeline reducing infra setup by 70%. HA & fault tolerance as core principles.',
    tags: ['aws', 'terraform', 'go'],
    category: 'Infra',
    year: '2025',
    image: thumb('// infra · 2025', 20),
  },
  {
    id: 2,
    title: 'Nexus Real-time Dashboard',
    desc: 'Low-latency monitoring for microservices. WebSocket telemetry, interactive charting.',
    tags: ['react', 'node', 'ws'],
    category: 'Frontend',
    year: '2024',
    image: thumb('// ui · 2024', 45),
  },
  {
    id: 3,
    title: 'Quantum API Gateway',
    desc: 'High-performance gateway handling 100k+ req/sec with rate limiting, auth, and OTel observability.',
    tags: ['go', 'redis', 'otel'],
    category: 'Backend',
    year: '2024',
    image: thumb('// backend · 2024', 60),
  },
  {
    id: 4,
    title: 'Neural Search Engine',
    desc: 'Semantic search using vector embeddings and ANN for sub-50ms queries at scale.',
    tags: ['python', 'postgres', 'pgvector'],
    category: 'Backend',
    year: '2023',
    image: thumb('// search · 2023', 90),
  },
];
