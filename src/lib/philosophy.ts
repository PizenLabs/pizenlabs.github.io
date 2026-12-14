/**
 * The full PizenLabs philosophy document, structured for the /philosophy page.
 *
 * Kept as typed data rather than rendered Markdown so the site ships no parser
 * and the editorial page can give tables, pull quotes, and section heads their
 * own treatment. Inline `**strong**`, `*emphasis*`, `code`, and links are
 * rendered by InlineText.
 */
export type PhilosophyBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'statement'; text: string }
  | { type: 'subheading'; text: string }
  | { type: 'list'; ordered?: boolean; items: string[] }
  | { type: 'quote'; text: string }
  | { type: 'table'; head: [string, string]; rows: [string, string][] };

export type PhilosophySection = {
  id: string;
  num: string;
  title: string;
  subtitle: string;
  blocks: PhilosophyBlock[];
};

export const PHILOSOPHY_SECTIONS: PhilosophySection[] = [
  {
    id: '01-our-purpose',
    num: '01',
    title: 'Our Purpose',
    subtitle: 'Why we exist',
    blocks: [
      {
        type: 'paragraph',
        text:
          'PizenLabs exists to explore, design, and build technology that meaningfully improves how people understand, create, and interact with the world around them.',
      },
      {
        type: 'paragraph',
        text:
          'We believe technology should expand human capabilities, not diminish them.',
      },
      {
        type: 'paragraph',
        text:
          'As software becomes increasingly complex and artificial intelligence continues to advance, new opportunities emerge alongside new challenges. Systems can perform more tasks, automate more processes, and operate with increasing autonomy. However, greater capability does not automatically translate into better outcomes for people.',
      },
      {
        type: 'list',
        items: [
          'Convenience can become dependency.',
          'Automation can reduce understanding.',
          'Complexity can hide important behavior.',
          'Powerful systems can gradually take control away from the people they were designed to serve.',
        ],
      },
      {
        type: 'paragraph',
        text:
          'We believe these challenges deserve thoughtful engineering, not simply more technology.',
      },
      {
        type: 'paragraph',
        text:
          'Our purpose is to build tools and systems that help people become more capable, productive, informed, and independent.',
      },
      {
        type: 'paragraph',
        text:
          'We do not aim to build technology for its own sake. We focus on meaningful problems where thoughtful engineering can make a genuine difference.',
      },
    ],
  },
  {
    id: '02-our-fundamental-belief',
    num: '02',
    title: 'Our Fundamental Belief',
    subtitle: 'Human capability and agency',
    blocks: [
      {
        type: 'paragraph',
        text:
          'Technology should work alongside people, not replace their ability to think, understand, and decide.',
      },
      {
        type: 'paragraph',
        text:
          'We believe human intelligence, judgment, curiosity, and creativity should remain central to technological progress.',
      },
      {
        type: 'paragraph',
        text:
          'Artificial intelligence should help people explore ideas, understand complex problems, develop new skills, and accomplish things that would otherwise be difficult or time-consuming.',
      },
      {
        type: 'list',
        items: [
          'It should encourage learning rather than eliminate the need to learn.',
          'It should strengthen reasoning rather than encourage blind acceptance.',
          'It should expand human potential rather than create unnecessary dependence.',
        ],
      },
      {
        type: 'paragraph',
        text:
          'We do not believe that every human task should be automated simply because automation is possible.',
      },
      {
        type: 'paragraph',
        text:
          'Nor do we believe that human involvement should be preserved through unnecessary restrictions when automation can genuinely help.',
      },
      {
        type: 'paragraph',
        text:
          'The goal is a meaningful balance: systems capable enough to provide real assistance, yet transparent and controllable enough to preserve human understanding and agency.',
      },
      {
        type: 'quote',
        text:
          'People should become more capable through technology, not less capable because of it.',
      },
    ],
  },
  {
    id: '03-our-engineering-principles',
    num: '03',
    title: 'Our Engineering Principles',
    subtitle: 'Five enduring principles',
    blocks: [
      {
        type: 'paragraph',
        text:
          'Our philosophy is translated into five enduring engineering principles.',
      },
      { type: 'subheading', text: '3.1 Human Growth over Dependency' },
      {
        type: 'paragraph',
        text:
          'Technology should empower people to become more capable, not make them passive users of increasingly opaque systems.',
      },
      {
        type: 'paragraph',
        text:
          'We design tools that support human reasoning, creativity, learning, and decision-making.',
      },
      {
        type: 'paragraph',
        text:
          'We value systems that help users understand what is happening, why it matters, and what they can do next.',
      },
      {
        type: 'paragraph',
        text:
          'AI should be an assistant and collaborator, not an unquestionable authority.',
      },
      {
        type: 'paragraph',
        text:
          'We want people to gain capability through using our tools, rather than gradually losing the ability to work without them.',
      },
      { type: 'subheading', text: '3.2 Legibility over Magic' },
      {
        type: 'paragraph',
        text:
          'Complexity should be understandable, and important behavior should never be hidden behind unnecessary abstraction.',
      },
      { type: 'paragraph', text: 'We value:' },
      {
        type: 'list',
        items: [
          'Explicit architectures',
          'Transparent execution flows',
          'Inspectable state',
          'Predictable behavior',
          'Meaningful feedback',
        ],
      },
      {
        type: 'paragraph',
        text:
          'A system should make it possible to understand what it does, how it operates, and where its limitations are.',
      },
      {
        type: 'statement',
        text:
          'We do not reject abstraction or sophisticated technology. We reject unnecessary opacity.',
      },
      {
        type: 'paragraph',
        text:
          'Open source is an important expression of this belief. Making source code available allows people to inspect, question, learn from, modify, and improve the systems they use.',
      },
      {
        type: 'paragraph',
        text: 'Understanding is part of the product, not an optional extra.',
      },
      { type: 'subheading', text: '3.3 Purposeful Optimization' },
      {
        type: 'paragraph',
        text:
          'Optimization is about achieving the best practical outcome with the right resources, capabilities, and complexity.',
      },
      {
        type: 'paragraph',
        text:
          'It is not about making everything smaller, removing every abstraction, minimizing code at any cost, or accumulating features without purpose.',
      },
      {
        type: 'paragraph',
        text: 'We believe good optimization begins with understanding.',
      },
      {
        type: 'list',
        items: [
          'Build what is necessary to solve the actual problem.',
          'Preserve capabilities that provide meaningful value.',
          'Remove complexity and functionality that no longer serve a purpose.',
          'Avoid unnecessary dependencies, abstraction, resource consumption, and operational overhead.',
          'Prioritize performance, responsiveness, efficiency, and maintainability.',
          'Never sacrifice essential correctness, reliability, safety, or usability for superficial improvements.',
        ],
      },
      {
        type: 'paragraph',
        text:
          'We do not optimize blindly. Every reduction, addition, and architectural decision should have a reason.',
      },
      {
        type: 'quote',
        text:
          'True optimization is knowing what is needed, what is valuable, and what is unnecessary.',
      },
      { type: 'subheading', text: '3.4 Safety with Flexibility' },
      {
        type: 'paragraph',
        text:
          'Safety should enable people to work confidently, not prevent them from working effectively.',
      },
      {
        type: 'paragraph',
        text:
          'We believe reliable systems need appropriate boundaries, understandable permissions, observable behavior, and meaningful control.',
      },
      {
        type: 'paragraph',
        text:
          'However, safety should not become synonymous with rigid restrictions.',
      },
      {
        type: 'paragraph',
        text:
          'Controls should reflect the actual risks, context, and consequences of an operation. Low-risk activities should not inherit unnecessary friction from high-risk scenarios. More consequential actions should receive appropriate safeguards.',
      },
      {
        type: 'paragraph',
        text:
          'We favor adaptable controls that preserve both operational efficiency and user confidence.',
      },
      {
        type: 'paragraph',
        text: 'A safe system should be capable, predictable, and practical.',
      },
      {
        type: 'quote',
        text:
          'Safety should make useful capabilities trustworthy, not make them unnecessarily inaccessible.',
      },
      { type: 'subheading', text: '3.5 Modular Craftsmanship' },
      {
        type: 'paragraph',
        text:
          'We believe good engineering comes from clear responsibilities, deliberate architecture, and careful implementation.',
      },
      {
        type: 'paragraph',
        text:
          'We favor small, focused components, well-defined interfaces, composable systems, and reliable integration.',
      },
      {
        type: 'paragraph',
        text:
          'We do not pursue modularity for its own sake or introduce architectural layers without a meaningful reason.',
      },
      {
        type: 'list',
        items: [
          'Each component should have a clear purpose.',
          'Each dependency should justify its existence.',
          'Each abstraction should provide value beyond the complexity it introduces.',
        ],
      },
      {
        type: 'paragraph',
        text:
          'We value maintainability, correctness, simplicity, and craftsmanship over unnecessary sophistication.',
      },
      {
        type: 'paragraph',
        text:
          'We build systems that can evolve without requiring every part to become more complicated.',
      },
    ],
  },
  {
    id: '04-our-approach-to-ai',
    num: '04',
    title: 'Our Approach to AI',
    subtitle: 'Intelligence in service of people',
    blocks: [
      {
        type: 'paragraph',
        text:
          'AI is an important area of exploration and development at PizenLabs.',
      },
      {
        type: 'paragraph',
        text:
          'We recognize its potential to transform software development, knowledge work, problem-solving, and human-computer interaction.',
      },
      {
        type: 'paragraph',
        text:
          'However, we do not measure progress simply by how much autonomy an AI system can achieve or how many tasks it can perform independently.',
      },
      {
        type: 'paragraph',
        text:
          'We care about how effectively AI helps people understand problems, make better decisions, and accomplish meaningful work.',
      },
      {
        type: 'paragraph',
        text: 'Our approach is built around the following beliefs.',
      },
      { type: 'subheading', text: 'Human agency remains fundamental' },
      {
        type: 'paragraph',
        text:
          'People should retain meaningful authority over decisions and actions that affect their work, systems, and environment.',
      },
      { type: 'subheading', text: 'Autonomy should be purposeful' },
      {
        type: 'paragraph',
        text:
          'AI should be allowed to operate independently when doing so is appropriate, useful, and within clearly understood boundaries.',
      },
      { type: 'subheading', text: 'Actions should remain understandable' },
      {
        type: 'paragraph',
        text:
          'Important operations, decisions, and changes should be observable and explainable to an appropriate degree.',
      },
      { type: 'subheading', text: 'Safety should be proportional to risk' },
      {
        type: 'paragraph',
        text:
          'Controls should adapt to the consequences of actions rather than impose the same restrictions everywhere.',
      },
      { type: 'subheading', text: 'Efficiency matters' },
      {
        type: 'paragraph',
        text:
          'AI systems should be responsive, lightweight, resource-conscious, and practical to use. Additional complexity should justify its cost.',
      },
      {
        type: 'quote',
        text:
          'We want to build AI that makes people better at what they do, not systems that encourage people to stop understanding what they are doing.',
      },
    ],
  },
  {
    id: '05-our-approach-to-building-software',
    num: '05',
    title: 'Our Approach to Building Software',
    subtitle: 'Consistency beyond AI',
    blocks: [
      {
        type: 'paragraph',
        text: 'Our philosophy must apply beyond AI.',
      },
      {
        type: 'paragraph',
        text:
          'Whether we are developing a developer tool, an agent runtime, an infrastructure component, or an entirely different kind of software, the same engineering mindset should remain consistent.',
      },
      {
        type: 'paragraph',
        text: 'We follow several practical commitments.',
      },
      {
        type: 'table',
        head: ['Commitment', 'What it means'],
        rows: [
          [
            '**Understand before building**',
            'Identify the real problem, its constraints, and the people affected before deciding on an implementation.',
          ],
          [
            '**Solve the problem, not an imagined larger problem**',
            'Avoid unnecessary scope expansion, premature generalization, and features without a clear purpose.',
          ],
          [
            '**Choose appropriate complexity**',
            'Use the simplest architecture that adequately addresses the actual requirements without sacrificing essential capabilities.',
          ],
          [
            '**Optimize with evidence**',
            'Use measurements, testing, and practical observation rather than assumptions or aesthetic preferences.',
          ],
          [
            '**Respect the user**',
            "Make software approachable, predictable, responsive, and considerate of the user's time and resources.",
          ],
          [
            '**Build for evolution**',
            'Prefer designs that can be maintained, extended, and improved without unnecessary architectural disruption.',
          ],
        ],
      },
      {
        type: 'paragraph',
        text:
          'We believe excellent software is not defined by how much it contains, but by how well its parts work together to solve the problems it was designed to address.',
      },
    ],
  },
  {
    id: '06-open-source',
    num: '06',
    title: 'Open Source',
    subtitle: 'Understanding as a shared value',
    blocks: [
      {
        type: 'paragraph',
        text:
          'We build in the open because we believe knowledge and understanding should be accessible.',
      },
      {
        type: 'paragraph',
        text:
          'Open source is more than a distribution model. It is an opportunity for people to inspect how systems work, learn from implementation decisions, challenge assumptions, and contribute improvements.',
      },
      { type: 'paragraph', text: 'We value:' },
      {
        type: 'list',
        items: [
          'Transparency in architecture and implementation.',
          'Clear documentation and meaningful technical discussions.',
          'Contributions that improve real capabilities and reliability.',
          'Respectful collaboration and constructive criticism.',
          'Sustainable development over unnecessary activity or artificial growth.',
        ],
      },
      {
        type: 'paragraph',
        text:
          'We do not measure success solely by repository counts, stars, downloads, or the number of contributors.',
      },
      {
        type: 'paragraph',
        text:
          'We care about whether our work is useful, whether it solves meaningful problems, and whether it creates lasting value for the people who use and build upon it.',
      },
      {
        type: 'statement',
        text:
          'We build in the open. Understanding is part of the product.',
      },
    ],
  },
  {
    id: '07-our-long-term-direction',
    num: '07',
    title: 'Our Long-Term Direction',
    subtitle: 'What we choose to build',
    blocks: [
      {
        type: 'paragraph',
        text:
          'PizenLabs is an independent open-source engineering laboratory.',
      },
      {
        type: 'paragraph',
        text:
          'Our interests may evolve as technology and real-world needs change. We do not intend to limit ourselves to a single programming language, product category, or technological trend.',
      },
      {
        type: 'paragraph',
        text: 'Our current focus is on three interconnected areas:',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          '**Human-Centered AI & Developer Tools:** Creating tools that help people work more effectively with AI, software, and increasingly complex development environments.',
          '**Intelligent Systems & Human-Controlled Agents:** Exploring systems that combine useful autonomy with transparency, appropriate safety, and meaningful human control.',
          '**Software Infrastructure & Engineering Systems:** Building efficient, reliable, composable foundations that make software easier to develop, understand, and operate.',
        ],
      },
      {
        type: 'paragraph',
        text:
          'These are areas of focus, not restrictions on what PizenLabs may explore in the future.',
      },
      {
        type: 'paragraph',
        text:
          'We will pursue opportunities where our philosophy and engineering capabilities can create meaningful value.',
      },
      {
        type: 'paragraph',
        text:
          'We do not aim to build the largest ecosystem, the most complicated platform, or the greatest number of products.',
      },
      {
        type: 'statement',
        text: 'We aim to build things that matter and build them well.',
      },
    ],
  },
  {
    id: '08-our-standard',
    num: '08',
    title: 'Our Standard',
    subtitle: 'How we make decisions',
    blocks: [
      {
        type: 'paragraph',
        text:
          'Philosophy has little value if it does not influence actual decisions.',
      },
      {
        type: 'paragraph',
        text:
          'We use the following questions as a practical reference when evaluating products, features, architecture, and engineering trade-offs.',
      },
      {
        type: 'table',
        head: ['Area', 'Question'],
        rows: [
          [
            '**Human Value**',
            'Does this genuinely help people become more capable or accomplish something meaningful?',
          ],
          [
            '**Human Agency**',
            "Does it preserve people's ability to understand, reason, and make decisions?",
          ],
          [
            '**Purpose**',
            'Does it solve a real problem, or are we adding complexity without sufficient value?',
          ],
          [
            '**Optimization**',
            'Is this the right balance of functionality, performance, resources, and complexity?',
          ],
          [
            '**Safety**',
            'Are the safeguards appropriate to the actual risks without introducing unnecessary restrictions?',
          ],
          [
            '**Clarity**',
            'Can people understand, inspect, and maintain the system?',
          ],
          [
            '**Sustainability**',
            'Can we continue improving and maintaining this without creating disproportionate long-term costs?',
          ],
        ],
      },
      {
        type: 'paragraph',
        text:
          'These questions are not a rigid checklist that every decision must satisfy identically. They are a framework for thoughtful judgment.',
      },
      {
        type: 'paragraph',
        text:
          'Engineering inevitably involves trade-offs. We do not expect every decision to maximize every quality simultaneously. We expect those decisions to be deliberate, understandable, and aligned with our fundamental beliefs.',
      },
    ],
  },
  {
    id: '09-who-we-are',
    num: '09',
    title: 'Who We Are',
    subtitle: 'An independent engineering laboratory',
    blocks: [
      {
        type: 'paragraph',
        text:
          'PizenLabs is built around curiosity, independent thinking, and a commitment to thoughtful engineering.',
      },
      {
        type: 'paragraph',
        text:
          'We value people who care about understanding problems, questioning assumptions, building reliable systems, and sharing knowledge.',
      },
      {
        type: 'paragraph',
        text:
          'We do not believe that meaningful engineering requires a large organization.',
      },
      {
        type: 'paragraph',
        text:
          'We welcome collaboration with people who share our values and want to contribute to useful, well-crafted open-source software.',
      },
      {
        type: 'paragraph',
        text:
          'As PizenLabs grows, we intend to build a team around shared principles, complementary capabilities, and a genuine commitment to the work, not simply organizational size.',
      },
      {
        type: 'paragraph',
        text:
          'We grow through meaningful work, shared understanding, and people who believe in what we build.',
      },
    ],
  },
  {
    id: '10-our-commitment',
    num: '10',
    title: 'Our Commitment',
    subtitle: 'What remains constant',
    blocks: [
      {
        type: 'paragraph',
        text:
          'Technology will continue to change. Tools will evolve. New paradigms will emerge. Our products and areas of research may take different directions over time.',
      },
      {
        type: 'paragraph',
        text: 'But our fundamental beliefs should remain consistent.',
      },
      {
        type: 'paragraph',
        text:
          'We will continue to question unnecessary complexity, prioritize meaningful optimization, build with care, and keep human capability and agency at the center of our work.',
      },
      {
        type: 'paragraph',
        text:
          'We will not pursue technology simply because it is possible, popular, or impressive.',
      },
      {
        type: 'paragraph',
        text: 'We will pursue it when it serves a meaningful purpose.',
      },
      {
        type: 'paragraph',
        text:
          'We build technology to empower people, not to replace what makes them capable.',
      },
    ],
  },
];

export default PHILOSOPHY_SECTIONS;
