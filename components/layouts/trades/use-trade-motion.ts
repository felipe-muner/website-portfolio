"use client";

import { useLayoutEffect, useRef } from "react";

/**
 * Motion shared by the trade templates, in the manner of the 8B ports (see thaw-motion.tsx):
 * - always: the bar hides on scroll down and comes back on scroll up
 * - only when motion is allowed: `data-live` on the root (gates the motion CSS), eased wheel
 *   scrolling, `data-in` on every [data-motion] once it is on screen, and `--p` (0 to 1) on every
 *   [data-scene] that is tall enough to be pinned
 */
export function useTradeMotion(rootSelector: string, onScene?: (name: string, progress: number) => void) {
  const report = useRef(onScene);
  useLayoutEffect(() => {
    report.current = onScene;
  });

  useLayoutEffect(() => {
    const root = document.querySelector<HTMLElement>(rootSelector);
    if (!root) return;
    const live = window.matchMedia("(prefers-reduced-motion: no-preference)").matches;
    const stop = new AbortController();
    const { signal } = stop;
    const bar = root.querySelector<HTMLElement>(".bar");
    const scenes = [...root.querySelectorAll<HTMLElement>("[data-scene]")];
    let lastY = window.scrollY;
    let queued = 0;

    if (live) root.dataset.live = "";

    const update = () => {
      queued = 0;
      const y = window.scrollY;
      if (bar && Math.abs(y - lastY) > 5) {
        bar.toggleAttribute("data-away", y > lastY && y > 160);
        lastY = y;
      }
      if (!live) return;
      for (const scene of scenes) {
        const box = scene.getBoundingClientRect();
        const range = box.height - window.innerHeight;
        if (!isPinned(scene) || box.bottom < 0 || box.top > window.innerHeight) continue;
        const progress = Math.min(1, Math.max(0, -box.top / range));
        scene.style.setProperty("--p", progress.toFixed(4));
        report.current?.(scene.dataset.scene ?? "", progress);
      }
    };
    const queue = () => {
      if (!queued) queued = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", queue, { passive: true, signal });
    window.addEventListener("resize", queue, { signal });
    bar?.addEventListener("focusin", () => bar.removeAttribute("data-away"), { signal });
    update();

    const watch = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-in", "");
          watch.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -14% 0px" },
    );
    if (live) {
      root.querySelectorAll("[data-motion]").forEach((el) => watch.observe(el));
      if (window.matchMedia("(pointer: fine)").matches) easeWheel(signal);
    }

    return () => {
      stop.abort();
      cancelAnimationFrame(queued);
      watch.disconnect();
      delete root.dataset.live;
    };
  }, [rootSelector]);
}

/** A scene is pinned when its CSS made it clearly taller than the screen and its stage sticky. */
function isPinned(scene: HTMLElement): boolean {
  const stage = scene.firstElementChild;
  return stage !== null && getComputedStyle(stage).position === "sticky" && scene.offsetHeight > window.innerHeight * 1.2;
}

/** Scroll a pinned scene to a point in its story. Returns false when it isn't pinned. */
export function scrollToScene(name: string, progress: number): boolean {
  const scene = document.querySelector<HTMLElement>(`[data-scene="${name}"]`);
  if (!scene || !isPinned(scene)) return false;
  const top = scene.getBoundingClientRect().top + window.scrollY;
  window.scrollTo({ top: top + progress * (scene.offsetHeight - window.innerHeight), behavior: "instant" });
  return true;
}

/** Eased wheel scrolling, same curve as the 8B ports. Trackpad pinch and nested scrollers are left alone. */
function easeWheel(signal: AbortSignal) {
  let target = 0;
  let current = 0;
  let last = 0;
  let frame = 0;
  const nested = (from: EventTarget | null) => {
    for (let node = from instanceof Element ? from : null; node && node !== document.body; node = node.parentElement) {
      if (/(auto|scroll)/.test(getComputedStyle(node).overflowY) && node.scrollHeight > node.clientHeight) return true;
    }
    return false;
  };
  const step = (now: number) => {
    current += (target - current) * (1 - Math.exp(-5.3 * Math.min(0.05, (now - last) / 1000)));
    last = now;
    if (Math.abs(target - current) < 0.5) current = target;
    window.scrollTo({ top: current, behavior: "instant" });
    frame = current === target ? 0 : requestAnimationFrame(step);
  };
  window.addEventListener(
    "wheel",
    (event) => {
      if (event.ctrlKey || Math.abs(event.deltaX) > Math.abs(event.deltaY) || nested(event.target)) return;
      event.preventDefault();
      if (!frame) target = current = window.scrollY;
      const unit = event.deltaMode === 1 ? 40 : event.deltaMode === 2 ? window.innerHeight : 1;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      target = Math.max(0, Math.min(max, target + event.deltaY * unit * 0.95));
      if (!frame) {
        last = performance.now();
        frame = requestAnimationFrame(step);
      }
    },
    { passive: false, signal },
  );
  const cancel = () => {
    cancelAnimationFrame(frame);
    frame = 0;
  };
  window.addEventListener("pointerdown", cancel, { signal });
  window.addEventListener("keydown", cancel, { signal });
  signal.addEventListener("abort", cancel);
}
