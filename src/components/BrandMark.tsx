/**
 * PizenLabs mark, inline so it inherits `currentColor` in both themes.
 * Same geometry as public/pizenlabs.svg (favicon).
 */
export default function BrandMark({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 89.928576 89.928567"
      className={className}
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d="m 26.048386,40.065787 c 0,0 46.43813,-46.4337801 42.418753,-18.244272 C 64.447762,50.011023 36.358266,105.54986 42.4741,81.702677 48.50323,58.798704 66.087816,17.802474 26.048386,40.065787 Z" />
      <circle cx="38.932163" cy="48.101715" r="8.0024385" />
    </svg>
  );
}
