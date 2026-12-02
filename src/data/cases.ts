export type Outcome = { value: string; label: string; tier?: 'Build fact' | 'Measured' | 'Target' | 'Shipped' };

export type Theme = {
  /** hero + card background */
  bg: string;
  /** text on bg */
  ink: string;
  ink2: string;
  /** accent used for links, chips and highlights */
  accent: string;
  /** accent readable on light page surfaces (defaults to accent) */
  accentInk?: string;
  /** soft panel colour on case pages */
  panel: string;
  panelInk: string;
  /** optional gradient / texture painted over bg */
  paint?: string;
  /** headline voice */
  display: 'sans' | 'serif';
  dark: boolean;
};

export type CaseStudy = {
  slug: string;
  order: number;
  name: string;
  client: string;
  kind: 'Shipped product' | 'Client work';
  year: string;
  title: string;
  dek: string;
  cardLine: string;
  problem: string;
  role: string;
  team: string;
  timeline: string;
  platforms: string[];
  outcomes: Outcome[];
  links: { label: string; href: string }[];
  hero: { src: string; alt: string; fit: 'device' | 'wide' | 'phones' };
  phones?: string[];
  /** Phone images already include a device frame (transparent PNG/WebP). */
  framed?: boolean;
  icon?: string;
  note?: string;
  /** false = lives in More work, not the main five */
  featured?: boolean;
  /** Body is encrypted behind a password (see scripts/lock.mjs). */
  locked?: boolean;
  theme: Theme;
};

export const cases: CaseStudy[] = [
  {
    slug: 'keepset',
    order: 1,
    name: 'Keepset',
    client: 'My product',
    kind: 'Shipped product',
    year: '2026',
    title: 'From a gap in the market to four Apple platforms in 25 days',
    dek: 'A private, on-device home for everything a person owns. I led product, research and design, and directed an AI engineer to build it natively.',
    cardLine: 'Designed, built with an AI engineer, and shipped to iPhone, iPad, Mac and Apple Watch.',
    problem:
      'People keep the facts about their pet, car, home and papers in five places. Existing apps each cover one slice, and most hold your records on their servers.',
    role: 'Product owner and designer: vision, research, prototype, every design call, App Store and QA',
    team: 'Me + Claude Code as the engineer',
    timeline: '25 days, Oct to Nov 2026',
    platforms: ['iPhone', 'iPad', 'Mac', 'Apple Watch'],
    outcomes: [
      { value: '25 days', label: 'from first plan to App Review', tier: 'Build fact' },
      { value: '4', label: 'Apple platforms from one codebase', tier: 'Build fact' },
      { value: '218', label: 'automated tests before every build', tier: 'Build fact' },
    ],
    links: [
      { label: 'App Store', href: 'https://apps.apple.com/us/app/keepset-things-you-own/id6827255194' },
      { label: 'keepsetapp.com', href: 'https://keepsetapp.com' },
    ],
    hero: { src: '/img/keepset/macbook.webp', alt: 'Keepset on Mac showing a keeper timeline with details panel', fit: 'wide' },
    framed: true,
    phones: ['/img/keepset/home-f.webp', '/img/keepset/timeline-f.webp', '/img/keepset/voice-f.webp'],
    icon: '/img/keepset/icon.webp',
    theme: {
      bg: '#eaf4f0',
      ink: '#0b2b27',
      ink2: '#3f5d58',
      accent: '#0f766e',
      panel: '#ffffff',
      panelInk: '#0b2b27',
      paint: 'radial-gradient(120% 90% at 0% 0%, #c8f2e1 0%, transparent 55%), radial-gradient(90% 80% at 100% 100%, #d7ece6 0%, transparent 60%)',
      display: 'sans',
      dark: false,
    },
  },
  {
    slug: 'world-bank',
    order: 2,
    name: 'World Bank Data Platform',
    client: 'The World Bank Group (via Cognizant)',
    kind: 'Client work',
    year: '2022 to 2026',
    title: 'One design system and the reporting tools it powers',
    dek: 'I turned a brittle, undocumented Figma library into a governed system shared with engineering, then used it to rebuild Standard Reports for staff who run lending decisions.',
    cardLine: 'Governance, documentation and a design and engineering partnership that made reporting faster to build and to use.',
    problem:
      'An undocumented component library slowed every team, and staff searched across disconnected domains to find the dashboards behind management decisions.',
    role: 'Senior Product Designer: design system owner and Standard Reports lead, guiding 8 designers',
    team: '2 designers, 2 researchers, design system engineer, product owner, dev team',
    timeline: 'Aug 2022 to Apr 2026',
    platforms: ['Responsive web', 'Design system'],
    outcomes: [
      { value: '92%', label: 'found what they needed without extra clicks', tier: 'Measured' },
      { value: '8s → 4s', label: 'report processing time', tier: 'Measured' },
      { value: '75%', label: 'personalised dashboards in month one', tier: 'Measured' },
    ],
    links: [],
    hero: { src: '/img/worldbank/hero.webp', alt: 'Standard Reports on desktop, tablet and phone', fit: 'device' },
    note: 'Screens recreated with sample data.',
    locked: true,
    theme: {
      bg: '#002244',
      ink: '#ffffff',
      ink2: '#b7c8dc',
      accent: '#4cc3f0',
      accentInk: '#0071bc',
      panel: '#f2f6fa',
      panelInk: '#0b1f36',
      paint:
        'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px) 0 0 / 32px 32px, linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px) 0 0 / 32px 32px, radial-gradient(80% 100% at 100% 0%, #0a4b8a 0%, transparent 60%)',
      display: 'sans',
      dark: true,
    },
  },
  {
    slug: 'milexplor',
    order: 3,
    name: 'Milexplor',
    client: 'My product',
    kind: 'Shipped product',
    year: '2026',
    title: 'Making every mile feel like discovery',
    dek: 'A trip tracker that clears a fog of war over every road you travel. Native iOS 26 with Liquid Glass, Apple Watch and CarPlay, and no account.',
    cardLine: 'Interaction craft on native iOS: a fog-of-war map, hold-to-end safety, badges and share cards.',
    problem:
      'Mileage apps feel like tax tools. People who love driving, walking and riding had no way to see how much of their world they have actually explored.',
    role: 'Product owner and designer: concept, interaction, motion, map styles, App Store',
    team: 'Me + Claude Code as the engineer',
    timeline: '2026',
    platforms: ['iPhone', 'Apple Watch', 'CarPlay'],
    outcomes: [
      { value: '8', label: 'map looks for the explored world', tier: 'Build fact' },
      { value: '40', label: 'badges, 15 free and 25 Pro', tier: 'Build fact' },
      { value: '0', label: 'accounts or servers, all trips stay on the phone', tier: 'Build fact' },
    ],
    links: [
      { label: 'App Store', href: 'https://apps.apple.com/us/app/milexplor/id6824304855' },
      { label: 'milexplor.com', href: 'https://milexplor.com' },
    ],
    hero: { src: '/img/milexplor/p-map.webp', alt: 'Milexplor map with explored roads highlighted', fit: 'phones' },
    framed: true,
    phones: ['/img/milexplor/p-home.webp', '/img/milexplor/p-map.webp', '/img/milexplor/p-parkday.webp'],
    icon: '/img/milexplor/icon.webp',
    theme: {
      bg: '#0646c9',
      ink: '#ffffff',
      ink2: '#c9dbff',
      accent: '#7cc4ff',
      accentInk: '#0066cc',
      panel: '#eef4ff',
      panelInk: '#06183f',
      paint: 'radial-gradient(90% 120% at 0% 100%, #0082ff 0%, transparent 60%), radial-gradient(70% 90% at 100% 0%, #062a7a 0%, transparent 70%)',
      display: 'sans',
      dark: true,
    },
  },
  {
    slug: 'artistfolio',
    order: 4,
    name: 'ArtistFolio',
    client: 'My product',
    kind: 'Shipped product',
    year: '2026',
    title: 'A zero-commission home where art finds its wall',
    dek: 'A two-sided marketplace for independent artists and collectors, built on trust: AR view-on-wall, direct contact and no cut of the sale.',
    cardLine: 'Two-sided marketplace design: discovery for collectors, a studio for artists, and trust without payments in the app.',
    problem:
      'Galleries often keep around half of a sale and marketplaces take their own cut, while collectors hesitate to buy art they cannot picture in their own home.',
    role: 'Product owner and designer: marketplace model, AR flow, artist studio, brand',
    team: 'Me + Claude Code as the engineer',
    timeline: '2026',
    platforms: ['iPhone', 'iPad'],
    outcomes: [
      { value: '0%', label: 'commission, artists keep every sale', tier: 'Shipped' },
      { value: '1:1', label: 'real-size AR preview on your wall', tier: 'Shipped' },
      { value: 'Guest', label: 'browsing, no account needed to look', tier: 'Shipped' },
    ],
    links: [
      { label: 'App Store', href: 'https://apps.apple.com/us/app/artistfolio/id6838094249' },
      { label: 'artistfolioapp.com', href: 'https://artistfolioapp.com' },
    ],
    hero: { src: '/img/artistfolio/screen-01_home.webp', alt: 'ArtistFolio home with featured collections', fit: 'phones' },
    framed: true,
    phones: ['/img/artistfolio/screen-01_home-f.webp', '/img/artistfolio/screen-03_detail-f.webp', '/img/artistfolio/screen-04_studio-f.webp'],
    icon: '/img/artistfolio/icon.webp',
    theme: {
      bg: '#f3efe7',
      ink: '#141217',
      ink2: '#5f5b66',
      accent: '#3b2bf0',
      panel: '#ffffff',
      panelInk: '#141217',
      paint: 'radial-gradient(60% 80% at 100% 0%, #e4defa 0%, transparent 60%)',
      display: 'serif',
      dark: false,
    },
  },
  {
    slug: 'discover-home-loans',
    order: 5,
    name: 'Discover Home Loans',
    client: 'Discover Financial',
    kind: 'Client work',
    year: '2019 to 2020',
    title: 'Two loan products, one confident choice',
    dek: 'I merged Home Equity Loans and Mortgage Refinance into one Discover Home Loans experience, with a shared information architecture and a calculator suite at its heart.',
    cardLine: 'Fintech information architecture: two product sites merged into one brand, with calculators that help people choose.',
    problem:
      'Two products marketed themselves separately with different post-login experiences, so customers could not tell which Discover loan was right for them.',
    role: 'User Experience Lead',
    team: 'Product owners, AEM and React Native engineers, content and brand',
    timeline: '10 months, launched 2020',
    platforms: ['Responsive web', 'AEM'],
    outcomes: [
      { value: '2 → 1', label: 'product sites merged under one brand', tier: 'Shipped' },
      { value: '5', label: 'loan calculators to help people choose', tier: 'Shipped' },
      { value: '10 mo', label: 'from joining to launch', tier: 'Shipped' },
    ],
    links: [],
    hero: { src: '/img/discover/hero.webp', alt: 'Discover Home Loans on tablet, laptop and phone', fit: 'device' },
    note: 'Screens recreated with sample data.',
    theme: {
      bg: '#1d2a33',
      ink: '#ffffff',
      ink2: '#b9c6cf',
      accent: '#ff6000',
      accentInk: '#c24a00',
      panel: '#f7f4f1',
      panelInk: '#1d2a33',
      paint: 'radial-gradient(70% 90% at 100% 100%, rgba(255,96,0,0.22) 0%, transparent 60%), radial-gradient(60% 80% at 0% 0%, #2c4b5f 0%, transparent 70%)',
      display: 'sans',
      dark: true,
    },
  },
  {
    slug: 'eventbuzz',
    order: 6,
    featured: false,
    name: 'EventBuzz',
    client: 'EventBuzz (client)',
    kind: 'Client work',
    year: '2026',
    title: 'Redesigning event engagement that actually works',
    dek: 'A full redesign of a browser-based event platform across the public website, the organiser dashboard and the attendee view, built design-system-first with Figma Make.',
    cardLine: 'AI-assisted, design-system-first redesign of a live event SaaS platform.',
    problem:
      'First-time organisers gave up before finishing setup, attendees dropped off on mobile, and live engagement data was invisible until the event was over.',
    role: 'Lead Product Designer, discovery to handoff',
    team: 'Client product and engineering team',
    timeline: '12 weeks',
    platforms: ['Website', 'Admin dashboard', 'Attendee web app'],
    outcomes: [
      { value: '68%', label: 'less time to set up an event', tier: 'Measured' },
      { value: '3x', label: 'poll completion rate', tier: 'Measured' },
      { value: '40%', label: 'fewer support tickets', tier: 'Measured' },
    ],
    links: [
      { label: 'Website prototype', href: 'https://citron-dance-68340769.figma.site/' },
      { label: 'Admin dashboard', href: 'https://jog-human-93936477.figma.site/' },
      { label: 'Attendee view', href: 'https://lyric-node-01601254.figma.site/' },
    ],
    hero: { src: '/img/eventbuzz/hero.webp', alt: 'EventBuzz website and organiser dashboard', fit: 'device' },
    note: 'Measured over 60 days after launch against the previous 60 days, from client analytics.',
    theme: {
      bg: '#0b1f4d',
      ink: '#ffffff',
      ink2: '#b9c7ea',
      accent: '#3d8bff',
      accentInk: '#1d5fd6',
      panel: '#f3f6fd',
      panelInk: '#0b1f4d',
      paint: 'radial-gradient(70% 90% at 100% 0%, #1b4fd8 0%, transparent 60%), radial-gradient(50% 70% at 0% 100%, rgba(61,139,255,0.35) 0%, transparent 70%)',
      display: 'sans',
      dark: true,
    },
  },
  {
    slug: 'compas',
    order: 7,
    featured: false,
    name: 'COMPAS',
    client: 'UnitedHealthcare',
    kind: 'Client work',
    year: '2020 to 2022',
    title: 'Modernising a 30-year-old policy admin system',
    dek: 'A design system and 380+ documented screens to move a JSP-era insurance tool to a clean, responsive and consistent experience.',
    cardLine: 'Enterprise healthcare: a design system and 380+ screens, led across four designers.',
    problem:
      'Staff managed customer policies in an application built nearly 30 years ago, with inconsistent screens and data tables that forced constant horizontal scrolling.',
    role: 'User Experience Lead, design system lead',
    team: '4 designers, 1 design engineer',
    timeline: '2020 to 2022',
    platforms: ['Responsive web', 'Design system'],
    outcomes: [
      { value: '380+', label: 'screens designed and documented', tier: 'Shipped' },
      { value: '4', label: 'designers working from one system', tier: 'Shipped' },
      { value: '1', label: 'Figma library shared with engineering', tier: 'Shipped' },
    ],
    links: [],
    hero: { src: '/img/more/compas.webp', alt: 'COMPAS person search on a laptop', fit: 'wide' },
    note: 'Screens recreated with sample data.',
    theme: {
      bg: '#e9f0c9',
      ink: '#0b1d3a',
      ink2: '#46546b',
      accent: '#002677',
      panel: '#ffffff',
      panelInk: '#0b1d3a',
      paint: 'radial-gradient(70% 90% at 100% 0%, #f4f7dc 0%, transparent 60%)',
      display: 'sans',
      dark: false,
    },
  },
];

export const more = [
  {
    name: 'EventBuzz',
    client: 'Event engagement SaaS',
    line: 'Full platform redesign with an AI-assisted, design-system-first workflow. Setup time down 68%, support tickets down 40%.',
    image: '/img/more/eventbuzz.webp',
    href: '/work/eventbuzz',
    tag: 'AI · SaaS · Admin',
  },
  {
    name: 'COMPAS',
    client: 'UnitedHealthcare',
    line: 'Modernised a 30-year-old policy admin system: a design system and 380+ documented screens, led across 4 designers.',
    image: '/img/more/compas.webp',
    href: '/work/compas',
    tag: 'Healthcare · Enterprise',
  },
  {
    name: 'Vaultrac',
    client: 'Concept',
    line: 'A secure, on-device iOS app that turns your digital life into a private, searchable timeline. Concept to investor prototype.',
    image: '/img/more/vaultrac.webp',
    href: '',
    tag: 'iOS · Privacy · Pitch',
  },
  {
    name: 'AI Glasses',
    client: 'Concepts',
    line: 'Ten cross-platform app concepts for Meta Orion, Apple glasses and the next wave of smart eyewear.',
    image: '/img/more/glasses.webp',
    href: 'https://claude.ai/public/artifacts/ec895306-a3eb-4f12-ab2d-befc3c184ba4',
    tag: 'Spatial · AI · Vision',
  },
];

export const all = [...cases].sort((a, b) => a.order - b.order);
export const byOrder = all.filter((c) => c.featured !== false);
export const nextOf = (slug: string) => {
  const i = all.findIndex((c) => c.slug === slug);
  return all[(i + 1) % all.length];
};

export const themeVars = (t: Theme) =>
  [
    `--c-bg:${t.bg}`,
    `--c-ink:${t.ink}`,
    `--c-ink2:${t.ink2}`,
    `--c-accent:${t.accent}`,
    `--c-accent-ink:${t.accentInk ?? t.accent}`,
    `--c-panel:${t.panel}`,
    `--c-panel-ink:${t.panelInk}`,
    `--c-paint:${t.paint ?? 'none'}`,
    `--c-display:${t.display === 'serif' ? 'var(--f-serif)' : 'var(--f-display)'}`,
  ].join(';');
