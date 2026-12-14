import { ArrowUpRight } from '@/lib/icons';
import {
  ARTICLES_PATH,
  DATE_FORMAT,
  readingMinutes,
  type Article,
} from '@/lib/content';

/**
 * An editorial row on /articles. A plain <a> rather than a router push: each
 * route is a fresh document, so scroll restoration and the back button stay
 * native.
 */
export default function ArticleCard({
  article,
  index,
}: {
  article: Article;
  index: number;
}) {
  return (
    <a
      href={`${ARTICLES_PATH}/${article.slug}`}
      className="article-row reveal"
      style={{ ['--reveal-i' as string]: index }}
    >
      <span className="article-row-index" aria-hidden="true">
        {String(index + 1).padStart(2, '0')}
      </span>

      <div className="article-row-main">
        <div className="article-row-meta">
          <span className="article-category">{article.category}</span>
          <span className="article-sep" aria-hidden="true" />
          <time dateTime={article.published}>
            {DATE_FORMAT.format(new Date(article.published))}
          </time>
          <span className="article-sep" aria-hidden="true" />
          <span>{readingMinutes(article)} min read</span>
        </div>

        <h2 className="article-row-title">{article.title}</h2>
        <p className="article-row-standfirst">{article.standfirst}</p>
      </div>

      <ArrowUpRight className="article-row-arrow" aria-hidden="true" />
    </a>
  );
}
