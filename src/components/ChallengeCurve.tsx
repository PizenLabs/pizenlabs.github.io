/**
 * A conceptual map for "The challenge": capability rises steeply while
 * understanding rises slowly, and the space between them widens.
 *
 * It is deliberately labelled as conceptual, not measured. The two curves
 * draw in when the figure enters the viewport (CSS + .is-visible); reduced
 * motion presents the completed chart.
 */
export default function ChallengeCurve() {
  return (
    <svg
      viewBox="0 0 520 330"
      className="curve-svg"
      role="img"
      aria-labelledby="curve-title curve-desc"
    >
      <title id="curve-title">Capability grows faster than understanding</title>
      <desc id="curve-desc">
        A conceptual chart. The capability curve climbs steeply from the
        bottom-left to the top-right. The understanding curve climbs much more
        slowly, leaving a widening hatched gap between the two.
      </desc>

      <defs>
        <pattern
          id="gap-hatch"
          width="7"
          height="7"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <line
            x1="0"
            y1="0"
            x2="0"
            y2="7"
            stroke="rgb(var(--c-band-accent))"
            strokeWidth="1"
            strokeOpacity="0.42"
          />
        </pattern>
      </defs>

      {/* Legend */}
      <g>
        <line
          x1="64"
          y1="20"
          x2="88"
          y2="20"
          stroke="rgb(var(--c-band-accent))"
          strokeWidth="2"
        />
        <text x="96" y="24" className="curve-label curve-label--accent">
          Capability
        </text>
        <line
          x1="206"
          y1="20"
          x2="230"
          y2="20"
          stroke="rgb(var(--c-band-fg))"
          strokeWidth="1.4"
        />
        <text x="238" y="24" className="curve-label">
          Understanding
        </text>
      </g>

      {/* Grid */}
      <g stroke="rgb(var(--c-band-fg) / 0.11)" strokeWidth="1">
        {[78, 124, 170, 216].map((y) => (
          <line key={y} x1="64" y1={y} x2="496" y2={y} />
        ))}
      </g>

      {/* Axes */}
      <g stroke="rgb(var(--c-band-fg) / 0.34)" strokeWidth="1">
        <line x1="64" y1="56" x2="64" y2="270" />
        <line x1="64" y1="270" x2="496" y2="270" />
      </g>
      <text x="496" y="298" textAnchor="end" className="curve-label">
        Time →
      </text>

      {/* The widening gap between capability and understanding */}
      <path
        d="M 64 262 C 198 252 304 198 474 78 L 474 176 C 334 214 200 242 64 262 Z"
        fill="url(#gap-hatch)"
        opacity="0.85"
      />
      <text x="392" y="168" textAnchor="middle" className="curve-label curve-label--accent">
        The gap
      </text>

      {/* Understanding: slow, steady */}
      <path
        d="M 64 262 C 198 252 334 226 474 176"
        fill="none"
        stroke="rgb(var(--c-band-fg))"
        strokeWidth="1.6"
        strokeLinecap="round"
        pathLength="1"
        className="curve-path curve-path--delay"
      />
      <circle cx="474" cy="176" r="3" fill="rgb(var(--c-band-fg))" />

      {/* Capability: steep, compounding */}
      <path
        d="M 64 262 C 198 252 304 198 474 78"
        fill="none"
        stroke="rgb(var(--c-band-accent))"
        strokeWidth="2"
        strokeLinecap="round"
        pathLength="1"
        className="curve-path"
      />
      <circle cx="474" cy="78" r="3.5" fill="rgb(var(--c-band-accent))" />
      <circle
        cx="474"
        cy="78"
        r="8"
        fill="none"
        stroke="rgb(var(--c-band-accent) / 0.45)"
        strokeWidth="1"
      />
    </svg>
  );
}
