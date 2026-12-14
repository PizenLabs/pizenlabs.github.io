import type { Project } from '@/lib/content';

/**
 * One diagram per project, built around what the project does:
 *
 *   OHGO — a runtime boundary around a small human core
 *   GRY  — a graph of symbols and their structural relationships
 *   Lynx — branching repository paths brought into focus
 */
export default function ProjectGlyph({ kind }: { kind: Project['slug'] }) {
  const shared = {
    viewBox: '0 0 200 200',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.2,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
    focusable: false,
  };

  if (kind === 'ohgo') {
    return (
      <svg {...shared}>
        <g className="spin" opacity="0.55">
          <circle cx="100" cy="100" r="84" strokeDasharray="4 8" />
        </g>
        <path d="M100 16A84 84 0 0 1 181 79" strokeWidth="1.5" />
        <path d="M19 79A84 84 0 0 1 100 16" opacity="0.45" />
        <path d="M100 42A58 58 0 0 1 158 100" />
        <path d="M100 158A58 58 0 0 1 42 100" opacity="0.7" />
        <path d="M100 42v14M158 100h-14M100 158v-14M42 100h14" opacity="0.5" />
        <circle cx="100" cy="42" r="3" fill="currentColor" stroke="none" />
        <circle cx="158" cy="100" r="3" fill="currentColor" stroke="none" />
        <circle cx="100" cy="158" r="3" fill="currentColor" stroke="none" />
        <circle cx="42" cy="100" r="3" fill="currentColor" stroke="none" />
        <rect x="86" y="86" width="28" height="28" />
        <rect x="94" y="94" width="12" height="12" fill="currentColor" stroke="none" opacity="0.85" />
      </svg>
    );
  }

  if (kind === 'gry') {
    return (
      <svg {...shared}>
        <g opacity="0.72">
          <path d="M38 58L86 42L140 66L164 112L126 154L78 146L38 118Z" />
          <path d="M86 42L120 104L78 146" />
          <path d="M120 104L140 66M120 104L164 112M120 104L38 118" />
        </g>
        <g className="spin">
          <circle cx="120" cy="104" r="16" strokeDasharray="2 5" />
        </g>
        <circle cx="120" cy="104" r="6" fill="currentColor" stroke="none" />
        {[
          [38, 58],
          [86, 42],
          [140, 66],
          [164, 112],
          [126, 154],
          [78, 146],
          [38, 118],
        ].map(([cx, cy]) => (
          <circle
            key={`${cx}-${cy}`}
            cx={cx}
            cy={cy}
            r="3.6"
            fill="currentColor"
            stroke="none"
            opacity="0.85"
          />
        ))}
        <path d="M22 100h10M168 100h10M100 22v10M100 168v10" opacity="0.35" />
      </svg>
    );
  }

  return (
    <svg {...shared}>
      <g opacity="0.8">
        <path d="M34 160L78 104L64 56" />
        <path d="M78 104L120 120L164 86" />
        <path d="M78 104L130 152" />
      </g>
      <circle cx="118" cy="112" r="38" strokeWidth="1.4" />
      <g className="spin">
        <circle cx="118" cy="112" r="22" strokeDasharray="2 5" opacity="0.7" />
      </g>
      <path d="M145 139L164 158" strokeWidth="1.4" />
      <circle cx="118" cy="112" r="4" fill="currentColor" stroke="none" />
      {[
        [34, 160],
        [64, 56],
        [164, 86],
        [130, 152],
        [78, 104],
      ].map(([cx, cy]) => (
        <circle
          key={`${cx}-${cy}`}
          cx={cx}
          cy={cy}
          r="3.4"
          fill="currentColor"
          stroke="none"
          opacity="0.85"
        />
      ))}
    </svg>
  );
}
