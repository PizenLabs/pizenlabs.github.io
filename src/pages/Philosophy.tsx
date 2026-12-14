import { ArrowLeft, ArrowUpRight } from '@/lib/icons';
import {
  PHILOSOPHY_SECTIONS,
  type PhilosophyBlock,
} from '@/lib/philosophy';
import InlineText from '@/components/InlineText';
import PageShell from '@/components/PageShell';
import { usePageMeta } from '@/lib/usePageMeta';

const PHILOSOPHY_META = {
  title: 'Philosophy & Engineering Principles — PizenLabs',
  description:
    'Technology should increase human capability without removing human agency. The full PizenLabs philosophy: purpose, engineering principles, our approach to AI and software, open source, and long-term direction.',
  path: '/philosophy',
};

function Block({ block }: { block: PhilosophyBlock }) {
  switch (block.type) {
    case 'statement':
      return (
        <p className="philosophy-statement">
          <InlineText text={block.text} />
        </p>
      );
    case 'subheading':
      return (
        <h3 className="philosophy-subhead">
          <InlineText text={block.text} />
        </h3>
      );
    case 'quote':
      return (
        <blockquote className="philosophy-quote">
          <p>
            <InlineText text={block.text} />
          </p>
        </blockquote>
      );
    case 'list': {
      const List = block.ordered ? 'ol' : 'ul';
      return (
        <List
          className={
            block.ordered
              ? 'philosophy-list philosophy-list--ordered'
              : 'philosophy-list'
          }
        >
          {block.items.map((item) => (
            <li key={item}>
              <InlineText text={item} />
            </li>
          ))}
        </List>
      );
    }
    case 'table':
      return (
        <div className="philosophy-table-wrap">
          <table className="philosophy-table">
            <thead>
              <tr>
                {block.head.map((cell) => (
                  <th key={cell} scope="col">
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr key={row[0]}>
                  {row.map((cell) => (
                    <td key={cell}>
                      <InlineText text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    default:
      return (
        <p>
          <InlineText text={block.text} />
        </p>
      );
  }
}

/**
 * The complete foundational document. A sticky contents index on wide
 * screens and a two-column index on narrow ones; the same data drives both.
 */
export default function Philosophy() {
  usePageMeta(PHILOSOPHY_META);

  return (
    <PageShell>
      <article className="shell philosophy-page">
        <a href="/#philosophy" className="article-back">
          <ArrowLeft aria-hidden="true" />
          Philosophy at PizenLabs
        </a>

        <header className="philosophy-page-head">
          <p
            className="kicker reveal"
            style={{ ['--reveal-i' as string]: 0 }}
          >
            Foundational document · Long-term direction · Version 1.0
          </p>
          <h1
            className="philosophy-page-title reveal-shift"
            style={{ ['--reveal-i' as string]: 1 }}
          >
            Philosophy &amp;
            <br />
            <em>Engineering Principles.</em>
          </h1>

          <div className="philosophy-page-intro">
            <blockquote
              className="philosophy-page-claim reveal"
              style={{ ['--reveal-i' as string]: 2 }}
            >
              Technology should increase human capability without removing
              human agency.
            </blockquote>
            <div
              className="philosophy-page-support reveal"
              style={{ ['--reveal-i' as string]: 3 }}
            >
              <p>
                We believe technology should help people understand more, think
                further, create better, and accomplish more, without making them
                dependent on systems they cannot understand or control.
              </p>
              <p className="philosophy-page-motto">
                Human capability is the purpose. Technology is the means.
              </p>
            </div>
          </div>
        </header>

        <div className="philosophy-layout">
          <aside className="philosophy-aside">
            <nav className="philosophy-toc" aria-label="Philosophy contents">
              <p className="philosophy-toc-title">Contents</p>
              <ol className="philosophy-toc-list">
                {PHILOSOPHY_SECTIONS.map((section) => (
                  <li key={section.id}>
                    <a href={`#${section.id}`}>
                      <span className="philosophy-toc-num">{section.num}</span>
                      <span>{section.title}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>

          <div className="philosophy-content">
            {PHILOSOPHY_SECTIONS.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="philosophy-section"
              >
                <header className="philosophy-section-head">
                  <span className="philosophy-section-num">{section.num}</span>
                  <div>
                    <h2 className="philosophy-section-title">
                      {section.title}
                    </h2>
                    <p className="philosophy-section-subtitle">
                      {section.subtitle}
                    </p>
                  </div>
                </header>
                <div className="philosophy-section-body">
                  {section.blocks.map((block, index) => (
                    <Block key={`${block.type}-${index}`} block={block} />
                  ))}
                </div>
              </section>
            ))}

            <footer className="philosophy-closing">
              <p>
                Build with purpose. Optimize with understanding. Keep humans in
                control.
              </p>
              <a href="/#philosophy" className="text-link text-link--up">
                Back to the lab
                <ArrowUpRight aria-hidden="true" />
              </a>
            </footer>
          </div>
        </div>
      </article>
    </PageShell>
  );
}
