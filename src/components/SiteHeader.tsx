import { useEffect, useRef, useState } from 'react';
import { Github, Menu, X } from '@/lib/icons';
import {
  ARTICLES_PATH,
  CHAPTERS,
  CONTACT_EMAIL,
  GITHUB_URL,
  PHILOSOPHY_PATH,
} from '@/lib/content';
import { useActiveChapter } from '@/lib/useActiveChapter';
import { usePath } from '@/lib/router';
import BrandMark from '@/components/BrandMark';
import ThemeToggle from '@/components/ThemeToggle';

/**
 * Masthead and navigation.
 *
 * The header is an editorial running head rather than a conventional centered
 * navbar: the mark and wordmark sit left, the active chapter sits beside a
 * hairline, and utilities stay right. On wide screens a fixed chapter rail
 * lives in the outer right margin; below that width the same contents open as
 * a full-height index panel from the "Contents" control.
 */
export default function SiteHeader() {
  const path = usePath();
  const isHome = path === '/';
  const activeId = useActiveChapter(isHome);
  const activeChapter = CHAPTERS.find((chapter) => chapter.id === activeId) ?? CHAPTERS[0];

  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Close the contents panel whenever the route changes.
  useEffect(() => {
    setOpen(false);
  }, [path]);

  useEffect(() => {
    if (!open) return;

    const panel = panelRef.current;
    const focusables = () =>
      Array.from(
        panel?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])') ?? []
      );

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (event.key !== 'Tab') return;
      const items = focusables();
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      const current = document.activeElement;
      if (event.shiftKey && current === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && current === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    focusables()[0]?.focus();

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  const runningLabel = isHome
    ? activeChapter.label
    : path === PHILOSOPHY_PATH
      ? 'Philosophy / Full document'
      : path === ARTICLES_PATH
        ? 'Field notes'
        : 'Field notes / Article';

  return (
    <>
      <header className="site-header">
        <div className="shell site-header-inner">
          <a href="/" className="brand" aria-label="PizenLabs — home">
            <BrandMark className="brand-mark" />
            <span className="brand-name">PizenLabs</span>
          </a>

          <span className="running-head" aria-hidden="true">
            {isHome && <span className="running-head-num">{activeChapter.index}</span>}
            <span>{runningLabel}</span>
          </span>

          <nav aria-label="Primary" className="header-actions">
            <a href={ARTICLES_PATH} className="header-link header-link--notes">
              Field notes
            </a>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer noopener"
              className="header-link header-link--github"
            >
              <Github aria-hidden="true" />
              GitHub
            </a>
            <ThemeToggle />
            <button
              ref={toggleRef}
              type="button"
              className="contents-toggle"
              aria-expanded={open}
              aria-controls="site-contents"
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
              <span>Contents</span>
            </button>
          </nav>
        </div>
      </header>

      {open && (
        <div id="site-contents" ref={panelRef} className="contents-panel">
          <div className="shell contents-panel-inner">
            <nav aria-label="Chapters">
              <div className="contents-list">
                {CHAPTERS.map((chapter) => (
                  <a
                    key={chapter.id}
                    href={`/#${chapter.id}`}
                    className="contents-link"
                    onClick={() => setOpen(false)}
                  >
                    <span className="contents-num">{chapter.index}</span>
                    <span className="contents-label">{chapter.label}</span>
                  </a>
                ))}
              </div>
            </nav>
            <div className="contents-utility">
              <a href={PHILOSOPHY_PATH} onClick={() => setOpen(false)}>
                Full philosophy
              </a>
              <a href={ARTICLES_PATH} onClick={() => setOpen(false)}>
                Field notes
              </a>
              <a href={GITHUB_URL} target="_blank" rel="noreferrer noopener">
                GitHub ↗
              </a>
              <a href={`mailto:${CONTACT_EMAIL}`}>Email the lab</a>
            </div>
          </div>
        </div>
      )}

      {isHome && (
        <nav className="chapter-rail" aria-label="Chapters">
          {CHAPTERS.map((chapter) => {
            const current = chapter.id === activeId;
            return (
              <a
                key={chapter.id}
                href={`/#${chapter.id}`}
                className="rail-item"
                aria-current={current ? 'true' : undefined}
              >
                <span className="rail-label">{chapter.short}</span>
                <span className="rail-tick" aria-hidden="true" />
              </a>
            );
          })}
        </nav>
      )}
    </>
  );
}
