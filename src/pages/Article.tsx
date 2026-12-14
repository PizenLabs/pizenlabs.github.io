import { ArrowLeft, ArrowUpRight } from '@/lib/icons';
import {
  ARTICLES_PATH,
  DATE_FORMAT,
  GITHUB_URL,
  readingMinutes,
  type Article as ArticlePost,
} from '@/lib/content';
import ArticleBody from '@/components/ArticleBody';
import PageShell from '@/components/PageShell';
import { usePageMeta } from '@/lib/usePageMeta';

/**
 * One post. Receives its article from the router, so the page itself is a pure
 * render — the slug is never re-parsed here.
 */
const ARTICLE_LD = {};

export default function Article({ article }: { article: ArticlePost }) {
  usePageMeta({
    title: `${article.title} — PizenLabs`,
    description: article.standfirst,
    path: `${ARTICLES_PATH}/${article.slug}`,
    type: 'article',
    publishedTime: article.published,
    jsonLd: ARTICLE_LD,
  });

  return (
    <PageShell>
      <article className="shell article-page">
        <div className="article-head">
          <a href={ARTICLES_PATH} className="article-back">
            <ArrowLeft aria-hidden="true" />
            All field notes
          </a>

          <div
            className="article-meta reveal"
            style={{ ['--reveal-i' as string]: 0 }}
          >
            <span className="article-category">{article.category}</span>
            <span className="article-sep" aria-hidden="true" />
            <time dateTime={article.published}>
              {DATE_FORMAT.format(new Date(article.published))}
            </time>
            <span className="article-sep" aria-hidden="true" />
            <span>{readingMinutes(article)} min read</span>
          </div>

          <h1
            className="article-title reveal-shift"
            style={{ ['--reveal-i' as string]: 1 }}
          >
            {article.title}
          </h1>

          <p
            className="article-standfirst reveal-shift"
            style={{ ['--reveal-i' as string]: 2 }}
          >
            {article.standfirst}
          </p>
        </div>

        <hr className="article-divider" />

        <ArticleBody blocks={article.body} />

        <aside className="article-cta">
          <div>
            <p className="kicker">Check our work</p>
            <h2 className="article-cta-title">
              Nothing here is a black box. Read it, run it, tell us what is wrong.
            </h2>
          </div>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noreferrer noopener"
            className="text-link text-link--up"
          >
            Read the source
            <ArrowUpRight aria-hidden="true" />
          </a>
        </aside>
      </article>
    </PageShell>
  );
}
