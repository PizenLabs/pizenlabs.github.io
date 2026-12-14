import { useEffect, useRef } from 'react';
import { useMotion } from '@/lib/useMotion';

/**
 * The cover's generative figure: a capability network around an open centre.
 *
 * Nodes are placed deterministically on a golden-angle spiral, linked to their
 * nearest neighbours, and drift slowly. The open ring in the middle is never
 * connected to the network — the image argues what the philosophy says:
 * connections stay visible, and the centre stays human.
 *
 * Performance contract:
 * - one canvas, DPR capped at 2, ~50-84 nodes
 * - rAF runs only while visible, tab-visible, and motion is `full`
 * - `calm` (reduced motion) paints one static frame; pointer focus still works
 * - colours resolve from theme tokens at init and on theme change, not per frame
 * - pointer influence is a small local displacement, not a persistent state
 */

type FieldNode = {
  x: number;
  y: number;
  phase: number;
  drift: number;
  size: number;
};

type FieldEdge = {
  a: number;
  b: number;
  weight: number;
};

type Palette = {
  node: string;
  line: string;
  accent: string;
};

function mulberry32(seed: number) {
  let state = seed >>> 0;
  return () => {
    state += 0x6d2b79f5;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

function rgba(triplet: string, alpha: number): string {
  return `rgba(${triplet.trim().split(/\s+/).join(', ')}, ${alpha})`;
}

function buildNetwork(count: number, rand: () => number) {
  const nodes: FieldNode[] = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  const inner = 0.13;
  const outer = 0.45;

  for (let i = 0; i < count; i += 1) {
    const t = (i + 0.5) / count;
    const radius = Math.sqrt(inner * inner + t * (outer * outer - inner * inner));
    const angle = i * goldenAngle + (rand() - 0.5) * 0.35;
    nodes.push({
      x: Math.cos(angle) * radius + (rand() - 0.5) * 0.024,
      y: Math.sin(angle) * radius + (rand() - 0.5) * 0.024,
      phase: rand() * Math.PI * 2,
      drift: 0.0025 + rand() * 0.0045,
      size: 0.8 + rand() * 1.2,
    });
  }

  const edges: FieldEdge[] = [];
  const seen = new Set<string>();
  for (let i = 0; i < nodes.length; i += 1) {
    const distances: { index: number; distance: number }[] = [];
    for (let j = 0; j < nodes.length; j += 1) {
      if (i === j) continue;
      const dx = nodes[i].x - nodes[j].x;
      const dy = nodes[i].y - nodes[j].y;
      distances.push({ index: j, distance: dx * dx + dy * dy });
    }
    distances.sort((a, b) => a.distance - b.distance);
    for (let k = 0; k < 2; k += 1) {
      const j = distances[k].index;
      const key = i < j ? `${i}-${j}` : `${j}-${i}`;
      if (seen.has(key)) continue;
      seen.add(key);
      edges.push({ a: i, b: j, weight: k === 0 ? 0.8 : 0.42 });
    }
  }

  return { nodes, edges };
}

export default function SystemField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const { mode } = useMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let palette: Palette = { node: '143, 214, 162', line: '98, 160, 118', accent: '175, 232, 187' };
    const resolvePalette = () => {
      const styles = getComputedStyle(canvas);
      const read = (name: string, fallback: string) =>
        styles.getPropertyValue(name).trim() || fallback;
      palette = {
        node: read('--c-field-node', '143 214 162'),
        line: read('--c-field-line', '98 160 118'),
        accent: read('--c-field-accent', '175 232 187'),
      };
    };
    resolvePalette();

    let cssSize = 0;
    let network = buildNetwork(64, mulberry32(0x51a7c0de));
    let pointer: { x: number; y: number } | null = null;
    let elapsed = 0;
    let last = 0;
    let raf = 0;
    let pointerFrame = 0;
    let running = false;
    let visible = true;
    let disposed = false;

    const draw = (time: number) => {
      if (disposed || cssSize === 0) return;
      const half = cssSize / 2;
      const rotation = time * 0.018;

      const cos = Math.cos(rotation);
      const sin = Math.sin(rotation);
      const points: { x: number; y: number; near: number }[] = new Array(network.nodes.length);

      for (let i = 0; i < network.nodes.length; i += 1) {
        const node = network.nodes[i];
        const baseX = node.x * cos - node.y * sin;
        const baseY = node.x * sin + node.y * cos;
        const breathe = 1 + Math.sin(time * 0.34 + node.phase) * node.drift;
        let x = baseX * breathe;
        let y = baseY * breathe;
        let near = 0;

        if (pointer) {
          const dx = x - pointer.x;
          const dy = y - pointer.y;
          const distance = Math.hypot(dx, dy);
          const radius = 0.2;
          if (distance > 0.0001 && distance < radius) {
            near = 1 - distance / radius;
            const push = near * 0.04;
            x += (dx / distance) * push;
            y += (dy / distance) * push;
          }
        }

        points[i] = { x: half + x * cssSize, y: half + y * cssSize, near };
      }

      ctx.clearRect(0, 0, cssSize, cssSize);

      // Instrument ticks around the outer edge.
      ctx.save();
      ctx.strokeStyle = rgba(palette.line, 0.18);
      ctx.lineWidth = 1;
      for (let i = 0; i < 48; i += 1) {
        const angle = (i / 48) * Math.PI * 2;
        const long = i % 4 === 0;
        const r1 = half * (long ? 0.86 : 0.9);
        const r2 = half * 0.95;
        ctx.beginPath();
        ctx.moveTo(half + Math.cos(angle) * r1, half + Math.sin(angle) * r1);
        ctx.lineTo(half + Math.cos(angle) * r2, half + Math.sin(angle) * r2);
        ctx.stroke();
      }
      ctx.restore();

      // Faint dashed guide rings.
      ctx.save();
      ctx.setLineDash([2, 7]);
      ctx.strokeStyle = rgba(palette.line, 0.2);
      ctx.lineWidth = 1;
      for (const radius of [0.25, 0.43]) {
        ctx.beginPath();
        ctx.arc(half, half, radius * cssSize, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();

      // Edges.
      ctx.lineWidth = 0.85;
      for (const edge of network.edges) {
        const from = points[edge.a];
        const to = points[edge.b];
        const near = Math.max(from.near, to.near);
        const alpha = 0.2 + edge.weight * 0.28 + near * 0.28;
        ctx.strokeStyle = rgba(palette.line, alpha);
        ctx.beginPath();
        ctx.moveTo(from.x, from.y);
        ctx.lineTo(to.x, to.y);
        ctx.stroke();
      }

      // Nodes.
      const unit = Math.max(1, cssSize / 520);
      for (let i = 0; i < points.length; i += 1) {
        const point = points[i];
        const node = network.nodes[i];
        const radius = Math.max(1, node.size * unit * (point.near > 0 ? 1.25 : 1));
        ctx.fillStyle = rgba(point.near > 0 ? palette.accent : palette.node, 0.52 + point.near * 0.44);
        ctx.beginPath();
        ctx.arc(point.x, point.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Open centre: the human stays outside the network's control.
      const ringRadius = half * 0.25;
      ctx.save();
      ctx.strokeStyle = rgba(palette.line, 0.22);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(half, half, ringRadius, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = rgba(palette.accent, 0.86);
      ctx.lineWidth = 1.35;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(half, half, ringRadius, 0.55, Math.PI * 2 - 0.35);
      ctx.stroke();

      const pulse = 0.74 + Math.sin(time * 0.9) * 0.18;
      ctx.fillStyle = rgba(palette.accent, pulse);
      ctx.beginPath();
      ctx.arc(half, half, Math.max(2, cssSize * 0.0085), 0, Math.PI * 2);
      ctx.fill();

      // A small marker travelling the open ring.
      const markerAngle = 0.55 + time * 0.16;
      ctx.fillStyle = rgba(palette.node, 0.9);
      ctx.beginPath();
      ctx.arc(
        half + Math.cos(markerAngle) * ringRadius,
        half + Math.sin(markerAngle) * ringRadius,
        Math.max(1.3, cssSize * 0.004),
        0,
        Math.PI * 2
      );
      ctx.fill();
      ctx.restore();
    };

    const drawStatic = () => {
      draw(mode === 'calm' ? 0 : elapsed);
    };

    const requestStaticDraw = () => {
      if (running || pointerFrame) return;
      pointerFrame = requestAnimationFrame(() => {
        pointerFrame = 0;
        drawStatic();
      });
    };

    const tick = (now: number) => {
      if (!running) return;
      if (last !== 0) elapsed += Math.min(0.05, (now - last) / 1000);
      last = now;
      draw(elapsed);
      raf = requestAnimationFrame(tick);
    };

    const updateLoop = () => {
      const shouldRun = mode === 'full' && visible && !document.hidden;
      if (shouldRun && !running) {
        running = true;
        last = 0;
        raf = requestAnimationFrame(tick);
      } else if (!shouldRun && running) {
        running = false;
        cancelAnimationFrame(raf);
        raf = 0;
        drawStatic();
      }
    };

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      const next = Math.round(Math.min(rect.width, rect.height || rect.width));
      if (next <= 0 || next === cssSize) return;
      cssSize = next;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(cssSize * dpr);
      canvas.height = Math.round(cssSize * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = cssSize < 340 ? 48 : cssSize < 500 ? 64 : 84;
      network = buildNetwork(count, mulberry32(0x51a7c0de));
      draw(mode === 'calm' ? 0 : elapsed);
    };

    resize();

    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(resize)
        : null;
    resizeObserver?.observe(wrap);
    if (!resizeObserver) window.addEventListener('resize', resize);

    const intersectionObserver =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              visible = entries[0]?.isIntersecting ?? true;
              updateLoop();
            },
            { threshold: 0 }
          )
        : null;
    intersectionObserver?.observe(canvas);

    const onVisibility = () => updateLoop();
    document.addEventListener('visibilitychange', onVisibility);

    const themeObserver = new MutationObserver(() => {
      resolvePalette();
      drawStatic();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const onPointerMove = (event: PointerEvent) => {
      if (!finePointer) return;
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0) return;
      pointer = {
        x: (event.clientX - rect.left) / rect.width - 0.5,
        y: (event.clientY - rect.top) / rect.height - 0.5,
      };
      requestStaticDraw();
    };
    const onPointerLeave = () => {
      pointer = null;
      requestStaticDraw();
    };
    if (finePointer) {
      canvas.addEventListener('pointermove', onPointerMove, { passive: true });
      canvas.addEventListener('pointerleave', onPointerLeave);
      canvas.addEventListener('pointercancel', onPointerLeave);
    }

    updateLoop();
    drawStatic();

    return () => {
      disposed = true;
      running = false;
      cancelAnimationFrame(raf);
      cancelAnimationFrame(pointerFrame);
      resizeObserver?.disconnect();
      if (!resizeObserver) window.removeEventListener('resize', resize);
      intersectionObserver?.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      themeObserver.disconnect();
      if (finePointer) {
        canvas.removeEventListener('pointermove', onPointerMove);
        canvas.removeEventListener('pointerleave', onPointerLeave);
        canvas.removeEventListener('pointercancel', onPointerLeave);
      }
    };
  }, [mode]);

  return (
    <div ref={wrapRef} className="field-wrap" aria-hidden="true">
      <canvas ref={canvasRef} className="field-canvas" />
    </div>
  );
}
