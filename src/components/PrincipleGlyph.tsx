import type { PrincipleGlyphKind } from '@/lib/content';

/**
 * Five small diagrams for the five principles. Each is a different idea, not
 * a repeated icon: growth, transparent structure, measured reduction, an
 * adaptable boundary, and separate modules.
 */
export default function PrincipleGlyph({ kind }: { kind: PrincipleGlyphKind }) {
  const shared = {
    viewBox: '0 0 64 64',
    className: 'principle-glyph',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.25,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
    focusable: false,
  };

  switch (kind) {
    case 'growth':
      return (
        <svg {...shared}>
          <path d="M32 54V15" />
          <path d="M32 43c-9 0-15-5-17-13" />
          <path d="M32 34c8 0 13-4 16-11" />
          <circle cx="32" cy="11" r="3" />
          <circle cx="14" cy="29" r="2" />
          <circle cx="49" cy="22" r="2" />
          <path d="M18 54h28" />
        </svg>
      );
    case 'legibility':
      return (
        <svg {...shared}>
          <path d="M14 14h36v36H14z" />
          <path d="M22 40l9-17 12 22" />
          <circle cx="22" cy="40" r="2.6" />
          <circle cx="31" cy="23" r="2.6" />
          <circle cx="43" cy="45" r="2.6" />
          <path d="M50 14l-5 5M14 50l5-5M14 14l5 5M50 50l-5-5" />
        </svg>
      );
    case 'optimization':
      return (
        <svg {...shared}>
          <path d="M32 10v6" />
          <path d="M11 22h42" />
          <path d="M18 31h28" />
          <path d="M25 40h14" />
          <path d="M12 51h40" strokeDasharray="2 5" />
          <circle cx="32" cy="40" r="2" />
        </svg>
      );
    case 'safety':
      return (
        <svg {...shared}>
          <path d="M9 32c8-14 15-20 23-20s15 6 23 20" />
          <path d="M9 32c8 14 15 20 23 20s15-6 23-20" strokeDasharray="1 5" />
          <circle cx="32" cy="32" r="4" />
          <path d="M32 16v6M32 42v6" />
        </svg>
      );
    case 'modular':
      return (
        <svg {...shared}>
          <rect x="10" y="10" width="18" height="18" />
          <rect x="36" y="10" width="18" height="18" />
          <rect x="10" y="36" width="18" height="18" />
          <rect x="36" y="36" width="18" height="18" />
          <path d="M28 19h8M19 28v8M45 28v8M28 45h8" />
        </svg>
      );
  }
}
