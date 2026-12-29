import type {
  ExperienceItem,
  PortfolioContent,
  ProjectItem,
  SiteContent,
} from './types';

export const STATIC_SITE: SiteContent = {
  telemetryNow: 'BUILDING TRACE',
  hero: {
    status: 'Now building Trace',
    statusSub: 'pre-launch',
    kicker: 'Fortune Alebiosu / Product engineer',
    titleWords: [
      'I',
      'build',
      'software',
      'for',
      'people',
      'with',
      'more',
      'ideas',
      'than\u00a0hours.',
    ],
    ledeHtml:
      'Fullstack, product-minded. I take ideas from first sketch to shipped, on web and mobile, with AI where it earns its place. Now: <a href="https://trace.fortunealebiosu.dev" class="ink">Trace</a>, a pre-launch review by specialist AI reviewers. Before it: <a href="https://www.usedeft.app/" class="ink">Deft</a>, <a href="https://apps.apple.com/us/app/keepsafe-private-ai-diary/id6757870120" class="ink">Keepsafe</a>, <a href="https://getsonder.vercel.app" class="ink">Sonder</a> and <a href="https://docguard.fortunealebiosu.dev" class="ink">DocGuard</a>.',
    primaryCta: { label: 'Open Trace ↗', href: 'https://trace.fortunealebiosu.dev' },
    secondaryCta: { label: 'See the work', href: '#work' },
    ticket: {
      jobNumber: 'JOB №\u00a0005',
      code: 'TRACE',
      title: 'Trace',
      subtitle: 'Review your app before the world does',
      client: 'Vibe coders',
      status: 'Pre-launch',
      where: 'trace.fortunealebiosu.dev',
      year: '2026',
      stampHtml: 'Now<br />building',
    },
  },
  now: {
    eyebrow: '01 — Now',
    title: 'Trace',
    image: '/assets/trace.webp',
    imageAlt:
      'Trace homepage artwork: “Review your app before the world does”, with a critical security finding from the Sentinel reviewer and Accept and Dismiss buttons.',
    imageCaption: 'trace.fortunealebiosu.dev',
    headline: 'Review your app before the world does.',
    paragraphs: [
      'AI got you to a working app fast. Specialist AI reviewers flag what could cost you and your users, so you can fix it before launch.',
      'It’s a pre-launch review for vibe coders.',
    ],
    chips: ['Pre-launch review', 'Specialist AI reviewers', 'Vibe coders'],
    cta: { label: 'Visit Trace ↗', href: 'https://trace.fortunealebiosu.dev' },
  },
  about: {
    eyebrow: '05 — About',
    title: 'About',
    paragraphsHtml: [
      'I like taking an idea all the way to something people can actually use.',
      'I’m a fullstack engineer, currently in graduate school, building web and mobile applications with React, TypeScript, Python and Java. I’m an AWS Certified Developer.',
      'Recent work has been a mix of products and the problems behind them. For <a href="https://www.usedeft.app/" class="ink">Deft</a>, I built an <a href="https://fortunethedev.hashnode.dev/hitt-ai-agent" class="ink">agentic onboarding form</a> that takes a creator’s niche idea and fleshes it out with follow-up questions. A <a href="https://fortunethedev.hashnode.dev/building-notifications" class="ink">notification system</a> I thought would take a weekend turned into queues, retries, caching and device permissions. This summer, as a football fan, I built a <a href="https://golazolive.vercel.app" class="ink">2026 World Cup visualization</a> (<a href="https://github.com/fortune710/world-cup-dashboard" class="ink">source</a>): a data pipeline that became a <a href="https://fortunethedev.hashnode.dev/fifa-wc-docker-setup" class="ink">multi-container setup</a>, a maze-like knockout bracket you can simulate, and a player dashboard on Postgres and FastAPI.',
      'At Adept I worked across the stack: React and TypeScript interfaces, Java APIs on microservices, and Python agentic workflows using LLMs and RAG. I’ve also led hackathon projects like Sonder and EventScout, including the data pipelines and performance work behind them.',
      'I care about clean architecture, reusable components, and systems that are fast without giving up how they feel. I also write beginner-friendly explainers on the stack I use every day.',
    ],
    spec: [
      { label: 'Now', value: 'In graduate school. Building Trace.' },
      { label: 'Cert', value: 'AWS Certified Developer – Associate' },
      { label: 'Languages', value: 'TypeScript, Python, Java' },
      { label: 'Frontend', value: 'React, Next.js, Tailwind' },
      { label: 'Backend', value: 'Node.js, Express, Spring Boot, FastAPI' },
      { label: 'Mobile', value: 'React Native' },
      { label: 'Data', value: 'PostgreSQL, MySQL, Prisma, Firebase' },
      { label: 'Cloud', value: 'AWS, Vercel' },
    ],
  },
  contact: {
    eyebrow: '06 — Contact',
    title: 'Got an idea that won’t leave you alone?',
    lede: 'I’m always up for talking about products, creators and unconventional ideas.',
    email: 'contact@fortunealebiosu.dev',
    socials: [
      { label: 'X / @alebiosuthedev ↗', href: 'https://x.com/alebiosuthedev' },
      { label: 'GitHub ↗', href: 'https://github.com/fortune710' },
      { label: 'LinkedIn ↗', href: 'https://linkedin.com/in/fortunealebiosu' },
      { label: 'Instagram ↗', href: 'https://instagram.com/fortune_thedev' },
    ],
  },
  artists: [
    { id: 'tems', name: 'Tems', image: '/assets/artists/tems.webp', tilt: -2.2, sortOrder: 0 },
    { id: 'asake', name: 'Asake', image: '/assets/artists/asake.webp', tilt: 1.6, sortOrder: 1 },
    { id: 'rema', name: 'Rema', image: '/assets/artists/rema.webp', tilt: -1, sortOrder: 2 },
    {
      id: 'burna-boy',
      name: 'Burna Boy',
      image: '/assets/artists/burna-boy.webp',
      tilt: 2,
      sortOrder: 3,
    },
    {
      id: 'dua-lipa',
      name: 'Dua Lipa',
      image: '/assets/artists/dua-lipa.webp',
      tilt: -1.8,
      sortOrder: 4,
    },
    { id: 'acdc', name: 'AC/DC', image: '/assets/artists/acdc.webp', tilt: 1.2, sortOrder: 5 },
    {
      id: 'royal-blood',
      name: 'Royal Blood',
      image: '/assets/artists/royal-blood.webp',
      tilt: -0.6,
      sortOrder: 6,
    },
    {
      id: 'harry-styles',
      name: 'Harry Styles',
      image: '/assets/artists/harry-styles.webp',
      tilt: 2.2,
      sortOrder: 7,
    },
    {
      id: 'bloody-civilian',
      name: 'Bloody Civilian',
      image: '/assets/artists/bloody-civilian.webp',
      tilt: -1.4,
      sortOrder: 8,
    },
  ],
};

export const STATIC_EXPERIENCE: ExperienceItem[] = [
  {
    id: 'lonestar',
    when: 'Jun – Sep 2026',
    role: 'Software Engineer',
    company: 'Lonestar Space',
    companyUrl: 'https://lonestar.space',
    description:
      'Worked on infrastructure for data centers in space at Lonestar, which builds sovereign, secure orbital data storage.',
    sortOrder: 0,
  },
  {
    id: 'nimbus',
    when: 'Nov 2025 – Feb 2026',
    role: 'Software Engineer',
    company: 'Nimbus',
    companyUrl: 'https://hirenimbus.com',
    description:
      'Engineering at Nimbus (HireNimbus), a home-services platform that matches homeowners with vetted local pros.',
    sortOrder: 1,
  },
  {
    id: 'adept',
    when: 'Sep 2024 – Aug 2025',
    role: 'Software Engineer',
    company: 'Adept Engineering Solutions',
    companyUrl: 'https://www.adeptengr.com',
    description:
      'Worked across the stack on internal and customer-facing systems: React and TypeScript interfaces, Java REST APIs on microservices, and Python agentic workflows using LLMs and RAG.',
    sortOrder: 2,
  },
  {
    id: 'ntrna',
    when: 'Aug 2021 – Mar 2024',
    role: 'Frontend Engineer',
    company: 'Ntrna Technologies',
    companyUrl: 'https://www.linkedin.com/company/ntrna-technologies-ltd',
    description:
      'Built the frontend of a student-internship platform: a reusable design system in React, TypeScript and shadcn/ui, performance work, and real-time messaging and notifications.',
    sortOrder: 3,
  },
];

export const STATIC_PROJECTS: ProjectItem[] = [
  {
    id: 'deft',
    slug: 'deft',
    title: 'Deft',
    description: 'An AI operator that plans, scripts and reviews content for creators with day jobs.',
    link: 'https://www.usedeft.app/',
    image: '/assets/deft-canva.webp',
    imageAlt:
      'The Deft Content Engine board: a four-column pipeline of planned posts on an amber background.',
    logo: '/assets/logos/deft.webp',
    number: '№ 003',
    meta: 'AI product · 2026',
    type: 'AI product',
    year: '2026',
    tilt: -1.8,
    featured: true,
    skills: ['AI', 'React', 'TypeScript'],
    sortOrder: 0,
  },
  {
    id: 'keepsafe',
    slug: 'keepsafe',
    title: 'Keepsafe',
    description:
      'A private, AI-powered diary for the moments too real for social media. Capture photos, video and voice notes, share only with your crew, and search by feeling.',
    link: 'https://apps.apple.com/us/app/keepsafe-private-ai-diary/id6757870120',
    image: '/assets/keepsafe.webp',
    imageAlt:
      'Keepsafe onboarding artwork: a grid of photo memories beside a torn-paper collage.',
    logo: '/assets/logos/keepsafe.webp',
    number: '№ 004',
    meta: 'iOS app · 2026',
    type: 'Mobile App',
    year: '2026',
    tilt: 1.4,
    featured: true,
    skills: ['iOS', 'AI', 'React Native'],
    sortOrder: 1,
  },
  {
    id: 'sonder',
    slug: 'sonder',
    title: 'Sonder',
    description:
      'Make friends through your Spotify taste. Sonder matches you with the people whose listening is closest to yours.',
    link: 'https://getsonder.vercel.app',
    github: 'https://github.com/fortune710',
    image: '/assets/sonder.webp',
    imageAlt:
      'Sonder landing page: “Discover your music tribe”, with a phone mockup of a listening profile.',
    logo: '/assets/logos/sonder.webp',
    number: '№ 001',
    meta: 'Mobile app · 2024',
    type: 'Mobile App',
    year: '2024',
    tilt: -1,
    featured: true,
    skills: ['React Native', 'Spotify'],
    sortOrder: 2,
  },
  {
    id: 'docguard',
    slug: 'docguard',
    title: 'DocGuard',
    description:
      'A safe home for personal documents and ID cards, with expiry reminders and QR-code scanning.',
    link: 'https://docguard.fortunealebiosu.dev',
    image: '/assets/docguard.webp',
    imageAlt:
      'DocGuard product mockup: two phones showing a National ID under My Cards, and an Inbox of driver’s license renewal reminders.',
    logo: '/assets/logos/docguard.webp',
    number: '№ 002',
    meta: 'Web app · 2024',
    type: 'Web App',
    year: '2024',
    tilt: 2,
    featured: true,
    skills: ['Web', 'React'],
    sortOrder: 3,
  },
  {
    id: 'archive',
    slug: 'archive',
    title: 'Everything else',
    description:
      'Experiments, side projects and the source behind a lot of the above, on GitHub.',
    link: 'https://github.com/fortune710',
    github: 'https://github.com/fortune710',
    image: '',
    imageAlt: '',
    logo: '',
    number: 'Archive',
    meta: 'Code',
    type: 'Archive',
    year: '',
    tilt: 0.8,
    skills: [],
    sortOrder: 99,
    isArchive: true,
  },
];

export function getStaticPortfolioContent(): PortfolioContent {
  return {
    site: STATIC_SITE,
    experience: STATIC_EXPERIENCE,
    projects: STATIC_PROJECTS,
    source: 'static',
  };
}

/** Local asset paths the seed script should upload to R2. */
export const SEED_ASSET_PATHS: { key: string; localPath: string; contentType: string }[] = [
  { key: 'media/trace.webp', localPath: 'public/assets/trace.webp', contentType: 'image/webp' },
  {
    key: 'media/deft-canva.webp',
    localPath: 'public/assets/deft-canva.webp',
    contentType: 'image/webp',
  },
  {
    key: 'media/keepsafe.webp',
    localPath: 'public/assets/keepsafe.webp',
    contentType: 'image/webp',
  },
  { key: 'media/sonder.webp', localPath: 'public/assets/sonder.webp', contentType: 'image/webp' },
  {
    key: 'media/docguard.webp',
    localPath: 'public/assets/docguard.webp',
    contentType: 'image/webp',
  },
  {
    key: 'media/logos/deft.webp',
    localPath: 'public/assets/logos/deft.webp',
    contentType: 'image/webp',
  },
  {
    key: 'media/logos/keepsafe.webp',
    localPath: 'public/assets/logos/keepsafe.webp',
    contentType: 'image/webp',
  },
  {
    key: 'media/logos/sonder.webp',
    localPath: 'public/assets/logos/sonder.webp',
    contentType: 'image/webp',
  },
  {
    key: 'media/logos/docguard.webp',
    localPath: 'public/assets/logos/docguard.webp',
    contentType: 'image/webp',
  },
  ...STATIC_SITE.artists.map((a) => ({
    key: `media/artists/${a.id}.webp`,
    localPath: `public/assets/artists/${a.id}.webp`,
    contentType: 'image/webp',
  })),
];
