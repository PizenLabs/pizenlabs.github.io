import type { ArticleBlock } from '@/lib/content';
import InlineText from '@/components/InlineText';

/**
 * Renders an article's `body`. Rhythm and typography come from `.article-body`
 * in index.css, so this file only decides which element each block becomes.
 */
export default function ArticleBody({ blocks }: { blocks: ArticleBlock[] }) {
  return (
    <div className="article-body">
      {blocks.map((block, i) => {
        switch (block.type) {
          case 'heading':
            return (
              <h2 key={`${block.type}-${i}`}>
                <InlineText text={block.text} />
              </h2>
            );
          case 'list':
            return (
              <ul key={`${block.type}-${i}`}>
                {block.items.map((item) => (
                  <li key={item}>
                    <InlineText text={item} />
                  </li>
                ))}
              </ul>
            );
          default:
            return (
              <p key={`${block.type}-${i}`}>
                <InlineText text={block.text} />
              </p>
            );
        }
      })}
    </div>
  );
}
