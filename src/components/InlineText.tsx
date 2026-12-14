import { Fragment } from 'react';

/**
 * Inline `code`, **strong**, *emphasis*, and [label](href) inside prose.
 *
 * Deliberately neither Markdown nor dangerouslySetInnerHTML: one split on a
 * single alternation regex, with React escaping every literal piece. Syntax
 * that does not match renders as the text the author wrote, which is the right
 * failure mode for prose.
 */
const INLINE = /(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)\s]+\))/g;
const LINK = /^\[([^\]]+)\]\(([^)\s]+)\)$/;

export default function InlineText({ text }: { text: string }) {
  return (
    <>
      {text.split(INLINE).map((part, i) => {
        if (part.startsWith('`') && part.endsWith('`')) {
          return <code key={i}>{part.slice(1, -1)}</code>;
        }
        if (part.startsWith('**') && part.endsWith('**')) {
          return <strong key={i}>{part.slice(2, -2)}</strong>;
        }
        if (part.startsWith('*') && part.endsWith('*')) {
          return <em key={i}>{part.slice(1, -1)}</em>;
        }
        const link = LINK.exec(part);
        if (link) {
          // External links open in a new tab; site links stay in the document.
          const external = link[2].startsWith('http');
          return (
            <a
              key={i}
              href={link[2]}
              {...(external
                ? { target: '_blank', rel: 'noreferrer noopener' }
                : null)}
            >
              {link[1]}
            </a>
          );
        }
        return <Fragment key={i}>{part}</Fragment>;
      })}
    </>
  );
}
