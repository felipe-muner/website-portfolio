"use client";

import { useEffect, useRef, type RefObject } from "react";

/** What the strands are doing. The page writes targets here; the canvas eases towards them. */
export interface StrandState {
  /** 1 = tied in a knot, 0 = flowing freely. */
  knot: number;
  /** 0 to 1: how far every strand but the gold one fades back. */
  focus: number;
  /** 0 to 1: a travelling wave, like a voice on a recording. */
  voice: number;
}

interface StrandsProps {
  state: RefObject<StrandState>;
  /** Knot position as a share of the canvas, wide screens then narrow ones. */
  at: readonly [number, number];
  atNarrow: readonly [number, number];
  color: string;
  gold: string;
  /** Draw the strands in from the left when first seen. */
  drawIn?: boolean;
}

/** Enough points that the tightest loops still look like curves. */
const POINTS = 440;
const POINTS_NARROW = 260;

/** A band of threads running across the page, tied in one knot. Purely decorative. */
export function Strands({ state, at, atNarrow, color, gold, drawIn = false }: StrandsProps) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const now: StrandState = { ...state.current };
    let width = 0;
    let height = 0;
    let frame = 0;
    let last = 0;
    let clock = 0;
    let drawn = drawIn && !still ? 0 : 1;

    const strand = (i: number, count: number) => {
      const narrow = width < 760;
      const [ax, ay] = narrow ? atNarrow : at;
      const cx = ax * width;
      const cy = ay * height;
      const size = Math.min(width * (narrow ? 0.36 : 0.19), height * 0.33);
      const lane = count === 1 ? 0 : i / (count - 1) - 0.5;
      const spread = Math.min(height * 0.62, 520);
      const a = i * 2.399;
      const turns = 1.5 + (i % 5) * 0.42;
      const points = narrow ? POINTS_NARROW : POINTS;
      const end = Math.max(2, Math.floor(points * drawn));
      ctx.beginPath();
      for (let n = 0; n <= end; n++) {
        const t = n / points;
        const x = -40 + (width + 80) * t;
        const near = Math.exp(-(((x - cx) / (size * 1.5)) ** 2));
        const flow = Math.sin(t * 5.2 + clock * 0.35 + lane * 1.6) * height * 0.055;
        const voice = now.voice * Math.sin(t * 46 - clock * 4.2 + lane * 3) * Math.sin(t * Math.PI) ** 2 * 13 * (0.4 + 0.6 * Math.sin(t * 9 + clock));
        const free = cy + lane * spread * (0.55 + 0.45 * Math.cos(t * 3.1 + 0.6)) + flow + voice;
        const pull = near * now.knot;
        const spin = turns * Math.PI * 2 * ((x - cx) / (size * 2.6)) + a + clock * 0.12;
        const radius = size * (0.45 + 0.55 * Math.abs(Math.sin(a * 1.7)));
        const px = x + pull * radius * 0.95 * Math.cos(spin);
        const py = free * (1 - pull) + pull * (cy + radius * Math.sin(spin * 1.27 + a));
        if (n === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
    };

    const paint = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.lineJoin = ctx.lineCap = "round";
      const count = width < 760 ? 15 : 25;
      const root = Math.floor(count / 2);
      ctx.strokeStyle = color;
      ctx.lineWidth = width < 760 ? 2.2 : 3.2;
      for (let i = 0; i < count; i++) {
        if (i === root) continue;
        ctx.globalAlpha = (0.42 + 0.5 * ((i * 7) % 10) / 10) * (1 - now.focus * 0.78);
        strand(i, count);
      }
      ctx.globalAlpha = 1;
      ctx.strokeStyle = gold;
      ctx.lineWidth = (width < 760 ? 3.6 : 5) + now.focus * 3;
      strand(root, count);
    };

    const tick = (time: number) => {
      const dt = Math.min(0.05, (time - last) / 1000);
      last = time;
      clock += dt;
      const ease = 1 - Math.exp(-4.5 * dt);
      now.knot += (state.current.knot - now.knot) * ease;
      now.focus += (state.current.focus - now.focus) * ease;
      now.voice += (state.current.voice - now.voice) * ease;
      drawn = Math.min(1, drawn + dt / 1.9);
      paint();
      frame = requestAnimationFrame(tick);
    };

    const fit = () => {
      const ratio = Math.min(2, window.devicePixelRatio || 1);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      paint();
    };
    const size = new ResizeObserver(fit);
    size.observe(canvas);

    const seen = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (!entry.isIntersecting || still) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    });
    seen.observe(canvas);

    return () => {
      cancelAnimationFrame(frame);
      size.disconnect();
      seen.disconnect();
    };
  }, [state, at, atNarrow, color, gold, drawIn]);

  return <canvas ref={ref} className="strands" aria-hidden="true" />;
}
