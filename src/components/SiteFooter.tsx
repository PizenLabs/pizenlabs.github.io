import { ArrowUpRight, Bluesky, Github, Linkedin } from '@/lib/icons';
import {
  ARTICLES_PATH,
  BLUESKY_HANDLE,
  BLUESKY_URL,
  CHAPTERS,
  CONTACT_EMAIL,
  FOUNDER_GITHUB_HANDLE,
  FOUNDER_GITHUB_URL,
  FOUNDER_NAME,
  GITHUB_URL,
  LINKEDIN_URL,
  PHILOSOPHY_DOC,
  PROJECTS,
} from '@/lib/content';
import BrandMark from '@/components/BrandMark';
import LabClock from '@/components/LabClock';

/**
 * Colophon footer: identity, chapter index, project index, and contact links.
 * The back-to-top control is a plain #top anchor; smooth scrolling and its
 * reduced-motion override live on html in CSS.
 */
export default function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-grid">
          <div className="footer-brand">
            <a href="/" className="brand" aria-label="PizenLabs — home">
              <BrandMark className="brand-mark" />
              <span className="brand-name">PizenLabs</span>
            </a>
            <p className="footer-statement">
              An independent open-source engineering laboratory. Technology
              should increase human capability without removing human agency.
            </p>
            <p className="footer-founder">
              Founder:{' '}
              <a
                href={FOUNDER_GITHUB_URL}
                target="_blank"
                rel="noreferrer noopener"
              >
                {FOUNDER_NAME}
              </a>{' '}
              <span className="mono-meta">({FOUNDER_GITHUB_HANDLE})</span>
            </p>
          </div>

          <nav aria-label="Chapters">
            <p className="footer-heading">Chapters</p>
            <ul className="footer-list">
              {CHAPTERS.map((chapter) => (
                <li key={chapter.id}>
                  <a href={`/#${chapter.id}`} className="footer-link">
                    {chapter.label}
                  </a>
                </li>
              ))}
              <li>
                <a href={ARTICLES_PATH} className="footer-link">
                  Field notes
                </a>
              </li>
            </ul>
          </nav>

          <nav aria-label="Projects">
            <p className="footer-heading">Projects</p>
            <ul className="footer-list">
              {PROJECTS.map((project) => (
                <li key={project.slug}>
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="footer-link"
                  >
                    {project.name}
                    <ArrowUpRight aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Connect">
            <p className="footer-heading">Connect</p>
            <ul className="footer-list">
              <li>
                <a href={`mailto:${CONTACT_EMAIL}`} className="footer-link">
                  {CONTACT_EMAIL}
                </a>
              </li>
              <li>
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="footer-link"
                >
                  <Github aria-hidden="true" />
                  GitHub
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={BLUESKY_URL}
                  target="_blank"
                  rel="noreferrer noopener me"
                  className="footer-link"
                >
                  <Bluesky aria-hidden="true" />
                  {BLUESKY_HANDLE}
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="footer-link"
                >
                  <Linkedin aria-hidden="true" />
                  LinkedIn
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </li>
              <li>
                <a href={PHILOSOPHY_DOC} className="footer-link">
                  Full philosophy
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="footer-base">
          <div className="footer-base-left">
            <span>© {year} PizenLabs — open source</span>
            <span>Build with purpose. Keep humans in control.</span>
          </div>
          <div className="footer-base-right">
            <LabClock />
            <a href="#top">Top ↑</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
