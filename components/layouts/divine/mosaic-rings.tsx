"use client";

import { useEffect, useRef, type RefObject } from "react";

/** What the rings are doing right now. `onFrame` updates it just before each frame is drawn. */
export interface RingState {
  /** Centre, as a share of the canvas. */
  x: number;
  y: number;
  /** Outer radius in px. */
  r: number;
  /** Height in px of the slot cut out on the right, where the name sits. 0 closes the rings. */
  slot: number;
  colors: readonly [string, string, string];
}

/** Rings from the logo: [inner edge, outer edge, rows of tiles], as a share of the outer radius. */
const BANDS = [[0.86, 1, 3], [0.755, 0.81, 1], [0.62, 0.705, 2]] as const;
/** The photo fills the hole up to here. */
export const HOLE = 0.6;

interface Tile { band: number; r0: number; r1: number; a0: number; a1: number; shade: number; delay: number; fromR: number; fromA: number; spin: number }

function layTiles(): Tile[] {
  const tiles: Tile[] = [];
  let seed = 7;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  BANDS.forEach(([inner, outer, rows], band) => {
    const h = (outer - inner) / rows;
    for (let row = 0; row < rows; row++) {
      const r0 = inner + h * row;
      const count = Math.round((Math.PI * 2 * (r0 + h / 2)) / (h * 1.12));
      const shift = random();
      for (let i = 0; i < count; i++) {
        const a0 = ((i + shift) / count) * Math.PI * 2;
        tiles.push({ band, r0, r1: r0 + h, a0, a1: a0 + (Math.PI * 2) / count, shade: random(), delay: (i / count) * 0.55 + random() * 0.2 + band * 0.12, fromR: 1.3 + random() * 1.5, fromA: (random() - 0.5) * 1.6, spin: (random() - 0.5) * 6 });
      }
    }
  });
  return tiles;
}

const ease = (t: number) => 1 - Math.pow(1 - t, 4);

/**
 * The hotel's logo, laid tile by tile. Tiles fly in once (`build`), then the rings turn slowly
 * against each other and catch the light. Without motion the finished rings are drawn once.
 */
export function MosaicRings({ state, onFrame, build = false }: { state: RefObject<RingState>; onFrame?: (state: RingState, width: number, height: number, seconds: number) => void; build?: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const report = useRef(onFrame);
  useEffect(() => { report.current = onFrame; });

  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx) return;
    const tiles = layTiles();
    const live = window.matchMedia("(prefers-reduced-motion: no-preference)").matches;
    let frame = 0;
    let visible = false;
    let width = 0;
    let height = 0;
    let started = 0;
    let ratio = 1;

    const draw = (now: number) => {
      started ||= now;
      const t = live ? (now - started) / 1000 : 60;
      const s = state.current;
      report.current?.(s, width, height, t);
      ctx.clearRect(0, 0, width, height);
      const cx = s.x * width;
      const cy = s.y * height;
      const reach = Math.hypot(Math.max(cx, width - cx), Math.max(cy, height - cy));
      // Everything has grown past the corners: nothing left to paint.
      if (s.r * BANDS[2][0] > reach || s.r < 2) return;
      ctx.save();
      if (s.slot > 0) {
        ctx.beginPath();
        ctx.rect(0, 0, width, height);
        ctx.rect(cx, cy - s.slot / 2, width, s.slot);
        ctx.clip("evenodd");
      }
      const light = -t * 0.35;
      for (const tile of tiles) {
        const k = build && live ? ease(Math.min(1, Math.max(0, (t - 0.15 - tile.delay) / 1.15))) : 1;
        if (k <= 0) continue;
        const turn = live ? t * [0.022, -0.05, 0.034][tile.band] : 0;
        const mid = (tile.a0 + tile.a1) / 2 + turn + tile.fromA * (1 - k);
        const rm = (tile.r0 + tile.r1) / 2;
        const far = rm + tile.fromR * (1 - k);
        const w = (tile.a1 - tile.a0) * rm * s.r;
        const h = (tile.r1 - tile.r0) * s.r;
        const x = cx + Math.cos(mid) * far * s.r;
        const y = cy + Math.sin(mid) * far * s.r;
        if (x < -w || x > width + w || y < -h || y > height + h) continue;
        const angle = mid + Math.PI / 2 + tile.spin * (1 - k);
        const cos = Math.cos(angle);
        const sin = Math.sin(angle);
        ctx.setTransform(ratio * cos, ratio * sin, -ratio * sin, ratio * cos, ratio * x, ratio * y);
        const grout = Math.max(0.6, h * 0.05);
        ctx.fillStyle = s.colors[tile.band];
        ctx.fillRect(-w / 2 + grout, -h / 2 + grout, w - grout * 2, h - grout * 2);
        // Hand-cut glass: every tile a slightly different tone, and a glint that travels round.
        const glint = Math.pow(Math.max(0, Math.cos(mid - light * (tile.band + 1))), 24) * (0.25 + tile.shade * 0.45);
        const tone = (tile.shade - 0.5) * 0.34;
        const alpha = glint + Math.abs(tone);
        ctx.fillStyle = tone > 0 || glint > 0.12 ? `rgba(255,255,255,${alpha.toFixed(3)})` : `rgba(0,0,0,${alpha.toFixed(3)})`;
        ctx.fillRect(-w / 2 + grout, -h / 2 + grout, w - grout * 2, h - grout * 2);
      }
      ctx.restore();
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const loop = (now: number) => {
      draw(now);
      frame = visible && live ? requestAnimationFrame(loop) : 0;
    };
    const size = new ResizeObserver(() => {
      ratio = Math.min(2, window.devicePixelRatio || 1);
      width = el.clientWidth;
      height = el.clientHeight;
      el.width = width * ratio;
      el.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      if (!frame) draw(performance.now());
    });
    size.observe(el);
    const watch = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && live && !frame) frame = requestAnimationFrame(loop);
    });
    watch.observe(el);
    return () => {
      cancelAnimationFrame(frame);
      size.disconnect();
      watch.disconnect();
    };
  }, [state, build]);

  return <canvas ref={canvas} aria-hidden="true" />;
}
