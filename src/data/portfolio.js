export const NAV_SCREENS = ['screen-01', 'screen-02', 'screen-03', 'screen-04'];

export const ABOUT_WORDS = [
  'I',
  'engineer',
  'high-craft',
  'digital',
  'interfaces',
  'where',
  'precision',
  'code',
  'meets',
  'kinetic',
  'motion',
  'and',
  'interactive',
  '3D',
  'architecture.',
];

export const PROJECTS = [
  {
    index: 0,
    code: '01 // NEURAL CANVAS',
    title: 'Neural Canvas',
    description:
      'Real-time generative shader playground and node-based visual synthesis engine running at 60fps in the browser. Engineered with custom WebGL pipelines for zero-overhead procedural art.',
    tags: ['WebGL', 'TypeScript', 'GLSL'],
    liveUrl: 'https://github.com',
    sourceUrl: 'https://github.com',
  },
  {
    index: 1,
    code: '02 // KINETIC OS',
    title: 'Kinetic OS',
    description:
      'Spatial desktop environment with physics-driven window management, keyboard-first command palette, and zero-latency state sync across distributed workspaces.',
    tags: ['React', 'GSAP', 'Tailwind'],
    liveUrl: 'https://github.com',
    sourceUrl: 'https://github.com',
  },
  {
    index: 2,
    code: '03 // ECHO PROTOCOL',
    title: 'Echo Protocol',
    description:
      'Distributed telemetry visualizer and low-latency audio-reactive interface for monitoring edge compute clusters in real time with sub-millisecond precision.',
    tags: ['Next.js', 'Node.js', 'Python'],
    liveUrl: 'https://github.com',
    sourceUrl: 'https://github.com',
  },
];

export const STACK_LAYERS = {
  1: {
    id: '01',
    code: '01 // FRONTEND',
    title: '01 FRONTEND',
    desc: 'Component-driven interfaces engineered for speed, accessibility, and strict type safety.',
    tools: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS'],
  },
  2: {
    id: '02',
    code: '02 // MOTION & 3D',
    title: '02 MOTION & 3D',
    desc: 'Hardware-accelerated spatial experiences, shaders, and choreographed micro-interactions.',
    tools: ['Three.js', 'GSAP', 'Framer Motion', 'WebGL'],
  },
  3: {
    id: '03',
    code: '03 // BACKEND & DB',
    title: '03 BACKEND & DB',
    desc: 'Resilient APIs, data pipelines, and relational schemas built for low-latency scale.',
    tools: ['Node.js', 'Python', 'PostgreSQL', 'GraphQL'],
  },
  4: {
    id: '04',
    code: '04 // DEVOPS & TOOLS',
    title: '04 DEVOPS & TOOLS',
    desc: 'Containerized deployments, automated CI/CD workflows, and cloud infrastructure.',
    tools: ['Docker', 'Git', 'AWS', 'CI/CD'],
  },
};

// DOM order is top slab first; translateZ values mirror the original stage logic.
export const STACK_SLABS = [
  {
    id: '04',
    label: '04 // DEVOPS & TOOLS',
    tools: ['Docker', 'Git', 'AWS', 'CI/CD'],
    baseClass: 'iso-slab group absolute inset-0 w-full h-full rounded-xl bg-black/85 backdrop-blur-md border border-white/25 p-6 flex flex-col justify-between text-left focus:outline-none',
    toolClass: 'font-label-sm text-label-sm px-2.5 py-1 rounded bg-zinc-900 border border-white/15 text-zinc-300',
  },
  {
    id: '03',
    label: '03 // BACKEND & DB',
    tools: ['Node.js', 'Python', 'PostgreSQL', 'GraphQL'],
    baseClass: 'iso-slab group absolute inset-0 w-full h-full rounded-xl bg-black/85 backdrop-blur-md border border-white/25 p-6 flex flex-col justify-between text-left focus:outline-none',
    toolClass: 'font-label-sm text-label-sm px-2.5 py-1 rounded bg-zinc-900 border border-white/15 text-zinc-300',
  },
  {
    id: '02',
    label: '02 // MOTION & 3D',
    tools: ['Three.js', 'GSAP', 'Framer Motion', 'WebGL'],
    baseClass: 'iso-slab group absolute inset-0 w-full h-full rounded-xl bg-black/85 backdrop-blur-md border border-white/25 p-6 flex flex-col justify-between text-left focus:outline-none',
    toolClass: 'font-label-sm text-label-sm px-2.5 py-1 rounded bg-zinc-900 border border-white/15 text-zinc-300',
  },
  {
    id: '01',
    label: '01 // FRONTEND',
    tools: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS'],
    baseClass: 'iso-slab group absolute inset-0 w-full h-full rounded-xl bg-black/90 backdrop-blur-md border border-white/45 p-6 flex flex-col justify-between text-left focus:outline-none',
    toolClass: 'font-label-sm text-label-sm px-2.5 py-1 rounded bg-zinc-900 border border-white/20 text-white',
  },
];

export const STACK_Z_OVERVIEW = { '04': 0, '03': 28, '02': 56, '01': 84 };
export const STACK_Z_EXPLODED = { '04': 0, '03': 420, '02': 840, '01': 1260 };

export const ACHIEVEMENTS = [
  {
    id: '01',
    title: '3x Hackathon Winner',
    org: 'ETHGlobal & Major League Hacking',
    date: '2023 — 2024',
    impact: '$18K+ Prizes',
    icon: 'trophy',
    desc: 'Engineered full-stack prototypes under 36-hour constraints, securing 1st place across developer tooling and real-time systems tracks.',
  },
  {
    id: '02',
    title: '500+ LeetCode Solved',
    org: 'Competitive Programming',
    date: '2022 — 2025',
    impact: 'Top 4.2% Global',
    icon: 'code_blocks',
    desc: 'Mastered dynamic programming, graph algorithms, and system optimization with a consistent 1900+ contest rating.',
  },
  {
    id: '03',
    title: 'Tech Club Lead',
    org: 'University Engineering Society',
    date: '2023 — 2024',
    impact: '400+ Members',
    icon: 'hub',
    desc: 'Directed weekly systems workshops, mentored 25+ student builders, and organized the annual flagship campus hackathon.',
  },
  {
    id: '04',
    title: 'Open Source Contributor',
    org: 'Core Web & Tooling Ecosystems',
    date: '2022 — Present',
    impact: '1.2K+ GitHub Stars',
    icon: 'terminal',
    desc: 'Authored performance-critical PRs, TypeScript utilities, and accessible UI primitives adopted by production engineering teams.',
  },
];

export const STACK_STAGE_TARGETS = [0, 0.25, 0.5, 0.75, 1.0];
