import { useState } from 'react';
import { ARTICLE_CATEGORIES, ARTICLES, ARTICLES_PATH } from '@/lib/content';
import ArticleCard from '@/components/ArticleCard';
import PageShell from '@/components/PageShell';
import { usePageMeta } from '@/lib/usePageMeta';

/** Newest first. Module scope, so filtering never re-sorts on a render. */
const BY_DATE = [...ARTICLES].sort((a, b) => b.published.localeCompare(a.published));

export default function Articles() {
  const [category, setCategory] = useState<string | null>(null);
  const visible = category
    ? BY_DATE.filter((article) => article.category === category)
    : BY_DATE;

  usePageMeta({
    title: 'Field notes — PizenLabs',
    description:
      'Working notes from the lab: what we tried, what broke, and what we would do again.',
    path: ARTICLES_PATH,
  });

  return (
    <PageShell>
      <section className="journal-header">
        <div className="shell">
          <p className="kicker reveal-shift">
            <span className="status-dot" aria-hidden="true" />
            Field notes
          </p>
          <h1 className="journal-title reveal-shift" style={{ ['--reveal-i' as string]: 1 }}>
            Reasoning, <em>written down.</em>
          </h1>
          <p className="journal-lede reveal-shift" style={{ ['--reveal-i' as string]: 2 }}>
            What we tried, what broke, and what we would do differently. Every
            post is open to correction — if something here is wrong, tell us.
          </p>
        </div>
      </section>

      <section className="rule-t">
        <div className="shell section-pad">
          <div className="journal-controls">
            <div
              className="journal-filters reveal"
              role="group"
              aria-label="Filter articles by category"
            >
              <button
                type="button"
                className="filter-tab"
                aria-pressed={category === null}
                onClick={() => setCategory(null)}
              >
                All
              </button>
              {ARTICLE_CATEGORIES.map((name) => (
                <button
                  key={name}
                  type="button"
                  className="filter-tab"
                  aria-pressed={category === name}
                  onClick={() => setCategory(name)}
                >
                  {name}
                </button>
              ))}
            </div>

            <p className="mono-meta reveal" aria-live="polite">
              {visible.length} {visible.length === 1 ? 'article' : 'articles'}
            </p>
          </div>

          <div className="journal-list">
            {visible.map((article, index) => (
              <ArticleCard key={article.slug} article={article} index={index} />
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
