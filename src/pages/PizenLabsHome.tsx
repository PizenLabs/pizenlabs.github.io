import { ArrowDown, ArrowUpRight } from '@/lib/icons';
import {
  ARTICLES,
  ARTICLES_PATH,
  BLUESKY_HANDLE,
  BLUESKY_URL,
  CHALLENGES,
  CONTACT_EMAIL,
  DATE_FORMAT,
  FOCUS_AREAS,
  FOUNDER_GITHUB_HANDLE,
  FOUNDER_GITHUB_URL,
  FOUNDER_NAME,
  GITHUB_URL,
  LINKEDIN_URL,
  PHILOSOPHY_PATH,
  PRINCIPLES,
  PROJECTS,
  readingMinutes,
} from '@/lib/content';
import ChallengeCurve from '@/components/ChallengeCurve';
import CopyEmail from '@/components/CopyEmail';
import PageShell from '@/components/PageShell';
import PrincipleGlyph from '@/components/PrincipleGlyph';
import ProjectGlyph from '@/components/ProjectGlyph';
import SystemField from '@/components/SystemField';

/** Newest first; the home page shows a teaser, not the whole archive. */
const RECENT = [...ARTICLES]
  .sort((a, b) => b.published.localeCompare(a.published))
  .slice(0, 2);

function ChapterHead({
  num,
  label,
  meta,
}: {
  num: string;
  label: string;
  meta?: string;
}) {
  return (
    <div className="chapter-head">
      <span className="chapter-num">{num}</span>
      <span>{label}</span>
      <span className="chapter-rule" aria-hidden="true" />
      {meta && <span className="chapter-meta">{meta}</span>}
    </div>
  );
}

export default function PizenLabsHome() {
  return (
    <PageShell>
      {/* ── 00 / COVER ──────────────────────────────────────────────────── */}
      <section id="cover" className="cover">
        <div className="shell cover-shell">
          <div className="cover-top">
            <p className="kicker">
              <span className="status-dot" aria-hidden="true" />
              Independent open-source engineering laboratory
            </p>
            <span className="cover-top-meta">pizenlabs.dev</span>
          </div>

          <div className="cover-grid">
            <div className="cover-copy">
              <h1 className="cover-title">
                <span className="title-line reveal-shift" style={{ ['--reveal-i' as string]: 1 }}>
                  Technology should
                </span>
                <span className="title-line reveal-shift" style={{ ['--reveal-i' as string]: 2 }}>
                  increase <em>human</em>
                </span>
                <span className="title-line reveal-shift" style={{ ['--reveal-i' as string]: 3 }}>
                  capability without
                </span>
                <span className="title-line reveal-shift" style={{ ['--reveal-i' as string]: 4 }}>
                  removing <em>agency.</em>
                </span>
              </h1>

              <div className="cover-lede-row">
                <p className="cover-lede reveal-shift" style={{ ['--reveal-i' as string]: 5 }}>
                  We build technology that helps people understand more, think
                  further, and accomplish more — without making them dependent on
                  systems they cannot understand or control.
                </p>
                <div className="cover-actions reveal-shift" style={{ ['--reveal-i' as string]: 6 }}>
                  <a href="#challenge" className="text-link">
                    Enter the lab
                    <ArrowDown aria-hidden="true" />
                  </a>
                  <a
                    href={GITHUB_URL}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="text-link text-link--up"
                  >
                    Read the source
                    <ArrowUpRight aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            <figure className="cover-figure reveal" style={{ ['--reveal-i' as string]: 2 }}>
              <SystemField />
              <figcaption className="figure-caption">
                <span className="figure-caption-tag">Fig. 00</span>
                <span>
                  Capability network — every connection stays visible; the centre
                  stays open.
                </span>
              </figcaption>
            </figure>
          </div>

          <div className="cover-bottom">
            <span>Human capability is the purpose.</span>
            <span>Technology is the means.</span>
          </div>
        </div>
      </section>

      {/* ── 01 / THE CHALLENGE ──────────────────────────────────────────── */}
      <section id="challenge" className="chapter band">
        <div className="shell">
          <ChapterHead num="01" label="The challenge" meta="Why we care" />

          <div className="challenge-grid">
            <div className="challenge-copy">
              <h2 className="section-title reveal">
                Capability is growing.
                <br />
                <em>Understanding is not.</em>
              </h2>
              <p className="section-lede reveal" style={{ ['--reveal-i' as string]: 1 }}>
                As software becomes increasingly complex and artificial
                intelligence advances, systems can do more — but greater
                capability does not automatically translate into better outcomes
                for people.
              </p>
            </div>

            <figure className="challenge-figure reveal" style={{ ['--reveal-i' as string]: 1 }}>
              <ChallengeCurve />
              <figcaption className="figure-caption">
                <span className="figure-caption-tag">Fig. 01</span>
                <span>
                  A conceptual map, not a measurement. Capability compounds;
                  understanding must keep pace.
                </span>
              </figcaption>
            </figure>
          </div>

          <ol className="tensions">
            {CHALLENGES.map((challenge, index) => (
              <li
                key={challenge.index}
                className="tension reveal"
                style={{ ['--reveal-i' as string]: index }}
              >
                <span className="tension-index">{challenge.index}</span>
                <div>
                  <p className="tension-statement">{challenge.statement}</p>
                  <p className="tension-detail">{challenge.detail}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="challenge-close">
            <p className="challenge-close-lead reveal">
              The answer is not to reject progress. It is to insist that progress{' '}
              <em>genuinely benefits people.</em>
            </p>
            <p className="challenge-close-note reveal">
              This is the question behind everything we build. Greater capability
              should expand human judgment, not quietly replace it.
            </p>
          </div>
        </div>
      </section>

      {/* ── 02 / PHILOSOPHY ─────────────────────────────────────────────── */}
      <section id="philosophy" className="chapter">
        <div className="shell">
          <ChapterHead num="02" label="Philosophy" meta="What we believe" />

          <div className="philosophy-intro">
            <h2 className="section-title reveal">
              A philosophy is only real
              <br />
              if it changes <em>decisions.</em>
            </h2>
            <p className="section-lede reveal" style={{ ['--reveal-i' as string]: 1 }}>
              Five engineering principles guide what we build — and what we choose
              not to build. They are a framework for judgment, not a rigid
              checklist.
            </p>
          </div>

          <div className="principles">
            {PRINCIPLES.map((principle, index) => (
              <article
                key={principle.index}
                className="principle-row reveal"
                style={{ ['--reveal-i' as string]: index }}
              >
                <div className="principle-marker">
                  <span className="principle-index">{principle.index}</span>
                  <PrincipleGlyph kind={principle.glyph} />
                </div>
                <div className="principle-head">
                  <h3 className="principle-title">
                    {principle.lead} <em>{principle.tail}</em>
                  </h3>
                  <p className="principle-statement">{principle.statement}</p>
                </div>
                <div className="principle-body">
                  <p className="principle-detail">{principle.detail}</p>
                  <blockquote className="principle-note">{principle.note}</blockquote>
                </div>
              </article>
            ))}
          </div>

          <div className="principles-foot">
            <p className="mono-meta">Full document · Version 1.0</p>
            <a href={PHILOSOPHY_PATH} className="text-link text-link--up">
              Read the full philosophy
              <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* ── 03 / DIRECTION ──────────────────────────────────────────────── */}
      <section id="direction" className="chapter">
        <div className="shell">
          <ChapterHead num="03" label="Direction" meta="Current focus" />

          <div className="direction-head">
            <h2 className="section-title reveal">
              What we are <em>exploring.</em>
            </h2>
            <p className="section-lede reveal" style={{ ['--reveal-i' as string]: 1 }}>
              Our interests will evolve as technology and real needs change.
              Today, our work centres on three interconnected areas.
            </p>
          </div>

          <div className="focus-list">
            {FOCUS_AREAS.map((area, index) => (
              <article
                key={area.index}
                className="focus-row reveal"
                style={{ ['--reveal-i' as string]: index }}
              >
                <span className="focus-index">{area.index}</span>
                <div className="focus-title-wrap">
                  <h3 className="focus-title">{area.title}</h3>
                </div>
                <div>
                  <p className="focus-description">{area.description}</p>
                  <ul className="focus-notes" aria-label="Themes">
                    {area.notes.map((note) => (
                      <li key={note} className="focus-note">
                        {note}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>

          <aside className="direction-note reveal">
            <p className="direction-note-lead">
              These are areas of focus, not permanent limits on what PizenLabs may
              explore.
            </p>
            <p className="direction-note-body">
              We do not aim to build the largest ecosystem, the most complicated
              platform, or the greatest number of products. We aim to build things
              that matter and build them well.
            </p>
          </aside>
        </div>
      </section>

      {/* ── 04 / WORK ───────────────────────────────────────────────────── */}
      <section id="work" className="chapter">
        <div className="shell">
          <ChapterHead num="04" label="Work" meta="Current projects" />

          <div className="work-head">
            <h2 className="section-title reveal">
              Built with purpose.
              <br />
              <em>Open to inspection.</em>
            </h2>
            <p className="section-lede reveal" style={{ ['--reveal-i' as string]: 1 }}>
              Each project is actual engineering work — a piece of the philosophy
              made runnable. All of it is open to be read, questioned, and
              improved.
            </p>
          </div>

          <div className="projects">
            {PROJECTS.map((project, index) => (
              <article
                key={project.slug}
                className={`project project--${project.slug} reveal`}
                style={{ ['--reveal-i' as string]: index }}
              >
                <div className="project-aside">
                  <div className="project-glyph">
                    <ProjectGlyph kind={project.slug} />
                  </div>
                  <span className="project-index">
                    {String(index + 1).padStart(2, '0')} /{' '}
                    {String(PROJECTS.length).padStart(2, '0')}
                  </span>
                </div>
                <div className="project-main">
                  <div className="project-meta">
                    <span className="project-kind">{project.kind}</span>
                    <span className="project-divider" aria-hidden="true" />
                    <span>{project.display}</span>
                  </div>
                  <h3 className="project-name">{project.name}</h3>
                  <p className="project-tagline">{project.tagline}</p>
                  <p className="project-summary">{project.summary}</p>
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="text-link text-link--up project-link"
                  >
                    {project.slug === 'ohgo'
                      ? 'Visit OHGO'
                      : `Read ${project.name} on GitHub`}
                    <ArrowUpRight aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div className="work-foot">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer noopener"
              className="text-link text-link--up"
            >
              All repositories on GitHub
              <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* ── 05 / PEOPLE ─────────────────────────────────────────────────── */}
      <section id="people" className="chapter">
        <div className="shell">
          <ChapterHead num="05" label="People" meta="Founder-led" />

          <div className="people-grid">
            <div className="people-plate reveal">
              <svg
                viewBox="0 0 200 200"
                className="people-monogram-ring"
                fill="none"
                aria-hidden="true"
                focusable="false"
              >
                <circle
                  cx="100"
                  cy="100"
                  r="78"
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeDasharray="3 7"
                />
                <path
                  d="M100 22A78 78 0 0 1 178 100"
                  stroke="currentColor"
                  strokeWidth="1.4"
                />
                <path
                  d="M100 178A78 78 0 0 1 22 100"
                  stroke="currentColor"
                  strokeWidth="1"
                  opacity="0.5"
                />
              </svg>
              <span className="people-initials" aria-hidden="true">
                AN
              </span>
              <div className="people-plate-meta">
                <span>Founder</span>
                <span>PizenLabs</span>
              </div>
            </div>

            <div className="people-copy reveal" style={{ ['--reveal-i' as string]: 1 }}>
              <p className="kicker">Founder-led · Independent</p>
              <h2 className="section-title people-name">
                {FOUNDER_NAME}
                <span className="people-handle">@{FOUNDER_GITHUB_HANDLE}</span>
              </h2>
              <p className="people-bio">
                PizenLabs is currently founder-led. It is built around curiosity,
                independent thinking, and a commitment to thoughtful engineering —
                a belief that meaningful engineering does not require a large
                organization.
              </p>
              <p className="people-bio people-bio--muted">
                As the lab grows, it will be shaped around shared principles,
                complementary capabilities, and a genuine commitment to the work,
                not organizational size.
              </p>
              <a
                href={FOUNDER_GITHUB_URL}
                target="_blank"
                rel="noreferrer noopener"
                className="text-link text-link--up"
              >
                github.com/{FOUNDER_GITHUB_HANDLE}
                <ArrowUpRight aria-hidden="true" />
              </a>
            </div>

            <aside className="people-future reveal" style={{ ['--reveal-i' as string]: 2 }}>
              <p className="kicker">The lab grows</p>
              <p className="people-future-text">
                We welcome collaboration with people who care about understanding
                problems, questioning assumptions, building reliable systems, and
                sharing knowledge.
              </p>
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noreferrer noopener"
                className="text-link text-link--up"
              >
                Work in the open
                <ArrowUpRight aria-hidden="true" />
              </a>
            </aside>
          </div>
        </div>
      </section>

      {/* ── 06 / GET INVOLVED ───────────────────────────────────────────── */}
      <section id="involved" className="chapter">
        <div className="shell">
          <ChapterHead num="06" label="Get involved" meta="Build in the open" />

          <div className="involved-grid">
            <div className="involved-copy reveal">
              <h2 className="involved-title">
                Build in <em>the open.</em>
              </h2>
              <p className="involved-lede">
                Explore the source code, contribute, discuss architecture, or
                collaborate. Understanding and sharing knowledge are part of the
                product.
              </p>
              <blockquote className="involved-quote">
                Open source is more than a distribution model. It is an invitation
                to inspect how a system works, question its assumptions, and
                improve it.
              </blockquote>
            </div>

            <div className="involved-panel reveal" style={{ ['--reveal-i' as string]: 1 }}>
              <p className="involved-label">Direct line to the lab</p>
              <a href={`mailto:${CONTACT_EMAIL}`} className="email-link">
                {CONTACT_EMAIL}
              </a>
              <div className="involved-copy-row">
                <CopyEmail email={CONTACT_EMAIL} />
                <p className="mono-meta">
                  Small and considered messages welcome — issues and patches too.
                </p>
              </div>
              <div className="involved-links">
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="involved-link"
                >
                  Explore the repositories
                  <ArrowUpRight aria-hidden="true" />
                </a>
                <a
                  href={BLUESKY_URL}
                  target="_blank"
                  rel="noreferrer noopener me"
                  className="involved-link"
                >
                  Follow {BLUESKY_HANDLE}
                  <ArrowUpRight aria-hidden="true" />
                </a>
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="involved-link"
                >
                  Connect on LinkedIn
                  <ArrowUpRight aria-hidden="true" />
                </a>
                <a href={PHILOSOPHY_PATH} className="involved-link">
                  Read the full philosophy
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── APPENDIX / FIELD NOTES ──────────────────────────────────────── */}
      <section id="notes" className="notes">
        <div className="shell notes-grid">
          <div className="notes-intro reveal">
            <p className="kicker">Appendix / Field notes</p>
            <h2 className="notes-title">
              Reasoning,
              <br />
              <em>written down.</em>
            </h2>
            <p className="notes-desc">
              What we tried, what broke, and what we would do differently. Every
              note is open to correction.
            </p>
          </div>

          <div className="reveal" style={{ ['--reveal-i' as string]: 1 }}>
            <div className="notes-list">
              {RECENT.map((article) => (
                <a
                  key={article.slug}
                  href={`${ARTICLES_PATH}/${article.slug}`}
                  className="note-row"
                >
                  <div>
                    <div className="note-meta">
                      <span>{article.category}</span>
                      <time dateTime={article.published}>
                        {DATE_FORMAT.format(new Date(article.published))}
                      </time>
                      <span>{readingMinutes(article)} min read</span>
                    </div>
                    <h3 className="note-title">{article.title}</h3>
                    <p className="note-standfirst">{article.standfirst}</p>
                  </div>
                  <ArrowUpRight className="note-arrow" aria-hidden="true" />
                </a>
              ))}
            </div>
            <a href={ARTICLES_PATH} className="text-link notes-more">
              All field notes
              <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
