import type { ReactNode } from 'react';
import SiteFooter from '@/components/SiteFooter';
import SiteHeader from '@/components/SiteHeader';

/**
 * The frame every route renders inside: skip link, ambient ground, scroll
 * progress line, header, footer. `id="top"` is shared by the footer's
 * back-to-top control and the skip link's target.
 */
export default function PageShell({ children }: { children: ReactNode }) {
  return (
    <div id="top" className="page relative flex min-h-screen flex-col">
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <div className="ground" aria-hidden="true" />
      <div className="progress-line" aria-hidden="true" />

      <SiteHeader />

      <main id="main" className="relative z-10 flex-1">
        {children}
      </main>

      <SiteFooter />
    </div>
  );
}
