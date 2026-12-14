/**
 * All page copy and links live here so presentation stays separate from
 * content. Editing this file is the only change needed to revise wording.
 */

export type Project = {
  slug: 'ohgo' | 'gry' | 'lynx';
  name: string;
  href: string;
  /** Human-readable destination shown in the meta line. */
  display: string;
  kind: string;
  tagline: string;
  summary: string;
};

export const PROJECTS: Project[] = [
  {
    slug: 'ohgo',
    name: 'OHGO',
    href: 'https://ohgo.pizenlabs.dev/',
    display: 'ohgo.pizenlabs.dev',
    kind: 'Agent runtime',
    tagline: 'Human-controlled agent runtime.',
    summary:
      'An AI agent runtime focused on human agency, safe execution, transparent behavior, flexibility, and efficient operation. Models are untrusted proposal engines; the runtime controls tool admission, capability policy, and state verification.',
  },
  {
    slug: 'gry',
    name: 'GRY',
    href: 'https://github.com/PizenLabs/gry',
    display: 'github.com/PizenLabs/gry',
    kind: 'Codebase intelligence',
    tagline: 'Codebase intelligence.',
    summary:
      'Symbol-centric discovery, code relationships, and structural understanding. Local-first code intelligence for AI agents and the people who read the code with them.',
  },
  {
    slug: 'lynx',
    name: 'Lynx',
    href: 'https://github.com/PizenLabs/lynx',
    display: 'github.com/PizenLabs/lynx',
    kind: 'Developer tool',
    tagline: 'Focused code and repository discovery.',
    summary:
      'A focused code and repository discovery tool — symbol-first discovery for AI-native developer tooling.',
  },
];

export type Challenge = {
  index: string;
  statement: string;
  detail: string;
};

export const CHALLENGES: Challenge[] = [
  {
    index: '01',
    statement: 'Convenience can become dependency.',
    detail: 'When a system removes the effort, it can also remove the understanding.',
  },
  {
    index: '02',
    statement: 'Automation can reduce understanding.',
    detail: 'Work hidden from view is work no one can question.',
  },
  {
    index: '03',
    statement: 'Complexity can hide important behavior.',
    detail: 'Opacity turns decisions into magic, even when the code is sound.',
  },
  {
    index: '04',
    statement: 'Powerful systems can take control away.',
    detail: 'Autonomy without boundaries quietly moves judgment out of human hands.',
  },
];

export type PrincipleGlyphKind =
  | 'growth'
  | 'legibility'
  | 'optimization'
  | 'safety'
  | 'modular';

export type Principle = {
  index: string;
  lead: string;
  tail: string;
  statement: string;
  detail: string;
  note: string;
  glyph: PrincipleGlyphKind;
};

export const PRINCIPLES: Principle[] = [
  {
    index: '01',
    lead: 'Human growth',
    tail: 'over dependency',
    statement:
      'Technology should empower people to become more capable, not make them passive users of increasingly opaque systems.',
    detail:
      'We design tools that support reasoning, creativity, learning, and decision-making. AI should be an assistant and collaborator, not an unquestionable authority.',
    note: 'People should gain capability through technology, not lose the ability to work without it.',
    glyph: 'growth',
  },
  {
    index: '02',
    lead: 'Legibility',
    tail: 'over magic',
    statement:
      'Complexity should be understandable, and important behavior should never be hidden behind unnecessary abstraction.',
    detail:
      'We value explicit architectures, transparent execution flows, inspectable state, predictable behavior, and meaningful feedback. Understanding is part of the product, not an optional extra.',
    note: 'We do not reject abstraction or sophisticated technology. We reject unnecessary opacity.',
    glyph: 'legibility',
  },
  {
    index: '03',
    lead: 'Purposeful',
    tail: 'optimization',
    statement:
      'Optimization is achieving the best practical outcome with the right resources, capabilities, and complexity.',
    detail:
      'We build what is necessary to solve the actual problem, preserve what provides real value, and remove what no longer serves a purpose. We optimize with evidence — never as an end in itself.',
    note: 'True optimization is knowing what is needed, what is valuable, and what is unnecessary.',
    glyph: 'optimization',
  },
  {
    index: '04',
    lead: 'Safety',
    tail: 'with flexibility',
    statement:
      'Safety should enable people to work confidently, not prevent them from working effectively.',
    detail:
      'Controls should reflect the actual risks, context, and consequences of an operation. Low-risk work should not inherit friction from high-risk scenarios; consequential actions deserve appropriate safeguards.',
    note: 'Safety should make useful capabilities trustworthy, not make them unnecessarily inaccessible.',
    glyph: 'safety',
  },
  {
    index: '05',
    lead: 'Modular',
    tail: 'craftsmanship',
    statement:
      'Good engineering comes from clear responsibilities, deliberate architecture, and careful implementation.',
    detail:
      'We favor small, focused components, well-defined interfaces, composable systems, and reliable integration — while avoiding architectural layers that exist without a meaningful reason.',
    note: 'Each component should have a clear purpose. Each abstraction should provide value beyond the complexity it introduces.',
    glyph: 'modular',
  },
];

export type FocusArea = {
  index: string;
  title: string;
  description: string;
  notes: string[];
};

export const FOCUS_AREAS: FocusArea[] = [
  {
    index: '01',
    title: 'Human-Centered AI & Developer Tools',
    description:
      'Tools that help people work more effectively with AI and increasingly complex software systems.',
    notes: ['Understanding', 'Inspection', 'Collaboration'],
  },
  {
    index: '02',
    title: 'Intelligent Systems & Human-Controlled Agents',
    description:
      'AI systems that combine useful autonomy with transparency, appropriate safety, and meaningful human control.',
    notes: ['Useful autonomy', 'Transparency', 'Meaningful control'],
  },
  {
    index: '03',
    title: 'Software Infrastructure & Engineering Systems',
    description:
      'Efficient, reliable, composable foundations that make software easier to develop, understand, and operate.',
    notes: ['Composability', 'Reliability', 'Legibility'],
  },
];

export type Chapter = {
  id: string;
  index: string;
  label: string;
  short: string;
};

/** Home page chapters, in document order. Shared by navigation and scrollspy. */
export const CHAPTERS: Chapter[] = [
  { id: 'cover', index: '00', label: 'Cover', short: 'Cover' },
  { id: 'challenge', index: '01', label: 'The challenge', short: 'Challenge' },
  { id: 'philosophy', index: '02', label: 'Philosophy', short: 'Philosophy' },
  { id: 'direction', index: '03', label: 'Direction', short: 'Direction' },
  { id: 'work', index: '04', label: 'Work', short: 'Work' },
  { id: 'people', index: '05', label: 'People', short: 'People' },
  { id: 'involved', index: '06', label: 'Get involved', short: 'Get involved' },
];

/**
 * Long-form posts. `body` is a small block union rather than Markdown: the site
 * ships no parser, and copy is authored in this file next to everything else.
 * Paragraph and list text may contain inline `code`, **strong**, and
 * [label](href) — rendered by ArticleBody, never injected as HTML.
 *
 * SEO note: publishing a new post means adding its URL to
 * public/sitemap.xml too, so crawlers discover it without rendering JS.
 */
export type ArticleBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'heading'; text: string }
  | { type: 'list'; items: string[] };

export type Article = {
  /** URL segment: /articles/<slug>. Also the React key. */
  slug: string;
  title: string;
  /** Card summary, post intro, and meta description. */
  standfirst: string;
  /** Label as written, e.g. 'Company'. The index derives its chips from these. */
  category: string;
  /** ISO date (YYYY-MM-DD). Formatted in UTC so it never shifts a day. */
  published: string;
  body: ArticleBlock[];
};

export const ARTICLES: Article[] = [
  {
    slug: 'introducing-pizenlabs',
    title: 'Introducing Pizenlabs',
    standfirst:
      'Who we are, what we are building, and why every part of it is open source.',
    category: 'Company',
    published: '2026-10-05',
    body: [
      {
        type: 'paragraph',
        text:
          'PizenLabs is an independent open-source engineering laboratory. We start from an idea about how people should work with machines, build the system that embodies that idea, and then publish the whole thing.',
      },
      {
        type: 'paragraph',
        text:
          'PizenLabs was founded by **An Ng** ([GitHub: anxng](https://github.com/anxng)).',
      },
      { type: 'heading', text: 'The idea we keep returning to' },
      {
        type: 'paragraph',
        text:
          'Technology should increase human capability without removing human agency. It is a test we can apply to any project: does this make the work more legible, or does it just move the decision somewhere less visible?',
      },
      {
        type: 'paragraph',
        text:
          'It is also why the work is open source. Understanding is part of the product, not a bonus feature shipped with it. If a system claims to help you think, you should be able to read exactly what it does.',
      },
      { type: 'heading', text: 'What is in flight' },
      {
        type: 'list',
        items: [
          '**OHGO** — a human-controlled agent runtime. Useful autonomy with transparency, appropriate safety, and meaningful human control. [Open it](https://ohgo.pizenlabs.dev/)',
          '**gry** — symbol-centric codebase intelligence and structural understanding. [Read the source](https://github.com/PizenLabs/gry)',
          '**lynx** — focused code and repository discovery for AI-native developer tooling. [Read the source](https://github.com/PizenLabs/lynx)',
        ],
      },
      { type: 'heading', text: 'How we work' },
      {
        type: 'paragraph',
        text:
          'Four habits, written the way we would like our own tools to behave:',
      },
      {
        type: 'list',
        items: [
          '**Inspect** — every claim is checkable against the code.',
          '**Understand** — understanding is part of the product, not a bonus.',
          '**Fork freely** — extend it, remix it, break it.',
          '**Contribute** — open an issue, send a patch. Small and considered changes are welcome.',
        ],
      },
      { type: 'heading', text: 'Why write this down' },
      {
        type: 'paragraph',
        text:
          'Reasoning belongs next to the code, not buried inside it. This section is where we write down what we tried, what broke, and what we would do differently — so a reader can check our work instead of taking it on trust.',
      },
      {
        type: 'paragraph',
        text:
          'Start with the [source](https://github.com/PizenLabs). It remains the most honest description of what we do.',
      },
    ],
  },
];

/**
 * Categories present in ARTICLES, in first-appearance order. Derived rather
 * than declared, so publishing a post under a new category is the only step
 * needed to make it a filter on the index.
 */
export const ARTICLE_CATEGORIES: string[] = [
  ...new Set(ARTICLES.map((article) => article.category)),
];

/** Route prefix, shared by the nav link and the router so the two cannot drift. */
export const ARTICLES_PATH = '/articles';

/** UTC, so an ISO date never renders as the day before west of Greenwich. */
export const DATE_FORMAT = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

/** Computed from the body rather than stored, so it cannot drift from it. */
export function readingMinutes(article: Article): number {
  const words = article.body.reduce(
    (total, block) =>
      total +
      (block.type === 'list' ? block.items : [block.text])
        .join(' ')
        .trim()
        .split(/\s+/).length,
    0
  );
  return Math.max(1, Math.round(words / 220));
}

/** Absolute origin, for canonical and og:url. Matches index.html. */
export const SITE_ORIGIN = 'https://pizenlabs.github.io';
export const GITHUB_URL = 'https://github.com/PizenLabs';
export const BLUESKY_URL = 'https://bsky.app/profile/pizenlabs.dev';
export const BLUESKY_HANDLE = '@pizenlabs.dev';
export const LINKEDIN_URL = 'https://www.linkedin.com/company/pizenlabs/about/';
export const FOUNDER_NAME = 'An Ng';
export const FOUNDER_GITHUB_HANDLE = 'anxng';
export const FOUNDER_GITHUB_URL = 'https://github.com/anxng';

/** Direct line to the lab. Rendered as a mailto: and a copy control. */
export const CONTACT_EMAIL = 'contact@pizenlabs.dev';

/** Full philosophy document, rendered by src/pages/Philosophy.tsx. */
export const PHILOSOPHY_PATH = '/philosophy';
