import { useEffect, useState } from 'react';

/**
 * Motion modes for the whole site.
 *
 * `full`  — the cover field drifts, the challenge chart draws in, and
 *            sections reveal as they scroll into view.
 * `calm`  — the visitor's system asked for less motion. Entrance reveals are
 *            skipped, the chart is presented complete, and the field canvas
 *            paints a single static frame. Hover feedback and colour changes
 *            remain.
 *
 * The mode lives on <html data-motion> rather than in a media query so that
 * CSS, JavaScript and the pre-paint bootstrap all read the same single
 * source of truth. The bootstrap script in index.html writes the attribute
 * before the first paint; this module reads it back rather than re-deriving
 * it, exactly like useTheme does with the `dark` class.
 */
export type MotionMode = 'full' | 'calm';

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

function isMode(value: string | null): value is MotionMode {
  return value === 'full' || value === 'calm';
}

/**
 * Module-level state with a tiny subscriber set, so every consumer sees the
 * same mode. Both the cover field and the scroll reveal read it; two copies
 * of the same state would eventually disagree.
 */
let current: MotionMode = isMode(document.documentElement.getAttribute('data-motion'))
  ? (document.documentElement.getAttribute('data-motion') as MotionMode)
  : 'full';
const listeners = new Set<(mode: MotionMode) => void>();

function apply(mode: MotionMode) {
  current = mode;
  document.documentElement.setAttribute('data-motion', mode);
  listeners.forEach((listener) => listener(mode));
}

/** Human-readable name for the current mode, used by the diagnostics. */
export function motionLabel(mode: MotionMode): string {
  return mode === 'calm' ? 'ambient only' : 'full';
}

/**
 * The site's motion mode.
 *
 * It follows the operating system for as long as the visitor is on the
 * page: switching the system setting switches the page's mode, live.
 */
export function useMotion() {
  const [mode, setMode] = useState<MotionMode>(current);

  useEffect(() => {
    listeners.add(setMode);
    // The mode can change between module load and mount (the OS).
    setMode(current);
    return () => {
      listeners.delete(setMode);
    };
  }, []);

  useEffect(() => {
    const mq = window.matchMedia(REDUCED_MOTION_QUERY);
    const onChange = () => apply(mq.matches ? 'calm' : 'full');

    mq.addEventListener('change', onChange);
    onChange();
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return { mode };
}
