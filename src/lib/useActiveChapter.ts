import { useEffect, useState } from 'react';
import { CHAPTERS } from '@/lib/content';

/**
 * Tracks which home-page chapter crosses the middle of the viewport.
 *
 * One observer watches every chapter element and reports the one inside a
 * thin band around the viewport centre. Only site-absolute `/#id` links
 * participate, so this is disabled on subpages. When the observer is
 * unavailable the cover chapter is used.
 */
export function useActiveChapter(enabled: boolean): string {
  const [active, setActive] = useState<string>(CHAPTERS[0].id);

  useEffect(() => {
    if (!enabled) {
      setActive(CHAPTERS[0].id);
      return;
    }

    const sections = CHAPTERS.map((chapter) =>
      document.getElementById(chapter.id)
    ).filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;

    if (typeof IntersectionObserver === 'undefined') {
      setActive(sections[0].id);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          setActive(entry.target.id);
        }
      },
      { rootMargin: '-42% 0px -52% 0px', threshold: 0 }
    );

    sections.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [enabled]);

  return active;
}
