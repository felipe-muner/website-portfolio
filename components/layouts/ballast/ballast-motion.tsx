"use client";

/*
 * Ballast (/gym/v7): the behaviour of 8B's Arcline template (MIT, see app/gym/v7/CREDITS.md),
 * ported from its inline script to one effect that cleans up after itself, so client
 * navigation and Strict Mode leave nothing behind.
 *
 * - always: nav hides on scroll down, the phone menu closes on a link, the demo form replies
 * - only when motion is allowed and the browser supports the CSS scroll scenes (the same test
 *   that gates the motion CSS): measured positions for those scenes, eased wheel scrolling,
 *   "is-in" entrances, offscreen pause for looping animations
 *
 * The markup is static HTML (BALLAST_MARKUP), so this code owns its DOM; on cleanup it
 * restores the markup exactly as it was rendered.
 */
import { useLayoutEffect } from "react";

type Cleanup = () => void;
type Measure = () => void;

function listen<E extends Event>(
  target: EventTarget,
  type: string,
  fn: (event: E) => void,
  options?: AddEventListenerOptions,
): Cleanup {
  const handler = fn as EventListener;
  target.addEventListener(type, handler, options);
  return () => target.removeEventListener(type, handler, options);
}

/** Layout position in the document, ignoring transforms (offsets, not getBoundingClientRect). */
function box(element: HTMLElement) {
  let x = 0;
  let y = 0;
  let node: Element | null = element;
  while (node instanceof HTMLElement) {
    x += node.offsetLeft;
    y += node.offsetTop;
    node = node.offsetParent;
  }
  return { x, y, w: element.offsetWidth, h: element.offsetHeight };
}

export function BallastMotion({ rootId }: { rootId: string }) {
  useLayoutEffect(() => {
    const root = document.getElementById(rootId);
    if (!root) return;
    const pristine = root.innerHTML;
    const live =
      matchMedia("(prefers-reduced-motion: no-preference)").matches &&
      CSS.supports("animation-timeline: view()") &&
      CSS.supports("order: sibling-index()");
    const stop = start(root, live);
    return () => {
      stop();
      root.innerHTML = pristine;
    };
  }, [rootId]);
  return null;
}

function start(root: HTMLElement, live: boolean): Cleanup {
  const cleanups: Cleanup[] = [];
  let disposed = false;
  const frame = (fn: FrameRequestCallback) => requestAnimationFrame((t) => !disposed && fn(t));
  const menuOpen = () => root.querySelector(":popover-open") !== null;

  /* ---------- measuring: rerun when the page or its fonts change size ---------- */
  const measures = new Set<Measure>();
  const safe = (fn: Measure) => {
    try {
      fn();
    } catch (error) {
      console.error("[ballast] measure failed", error);
    }
  };
  const measure = (fn: Measure) => {
    measures.add(fn);
    safe(fn);
  };
  let remeasureQueued = false;
  const remeasure = () => {
    if (remeasureQueued) return;
    remeasureQueued = true;
    frame(() => {
      remeasureQueued = false;
      measures.forEach(safe);
    });
  };
  const resize = new ResizeObserver(remeasure);
  resize.observe(root);
  cleanups.push(() => resize.disconnect(), listen(window, "load", remeasure));
  document.fonts.ready.then(() => !disposed && remeasure());

  /* ---------- navigation ---------- */
  const bar = root.querySelector<HTMLElement>('[data-8b-bar="hide"]');
  if (bar) {
    const after = parseFloat(bar.getAttribute("data-8b-bar-after") ?? "0") || 0;
    let last = window.scrollY;
    let travel = 0;
    let queued = false;
    const update = () => {
      queued = false;
      const y = window.scrollY;
      const dy = y - last;
      last = y;
      if (y <= after || menuOpen()) {
        bar.removeAttribute("data-8b-hidden");
        travel = 0;
        return;
      }
      if (Math.sign(dy) !== Math.sign(travel)) travel = 0;
      travel += dy;
      if (travel > 6) bar.setAttribute("data-8b-hidden", "");
      else if (travel < -6) bar.removeAttribute("data-8b-hidden");
    };
    cleanups.push(
      listen(window, "scroll", () => {
        if (queued) return;
        queued = true;
        frame(update);
      }, { passive: true }),
      listen(bar, "focusin", () => bar.removeAttribute("data-8b-hidden")),
    );
  }
  cleanups.push(
    listen<MouseEvent>(root, "click", (event) => {
      if (!(event.target instanceof Element)) return;
      const open = event.target.closest("a[href]")?.closest<HTMLElement>(":popover-open");
      open?.hidePopover();
    }),
  );

  /* ---------- demo form: validate, reply, reset ---------- */
  const form = root.querySelector<HTMLFormElement>(".ct-form");
  const status = form?.querySelector<HTMLElement>(".ct-status");
  if (form && status) {
    form.noValidate = true;
    cleanups.push(
      listen(form, "submit", (event) => {
        event.preventDefault();
        const valid = form.checkValidity();
        status.textContent = (valid ? status.dataset.ok : status.dataset.error) ?? "";
        if (valid) form.reset();
        else form.querySelector<HTMLElement>(":invalid")?.focus();
      }),
    );
  }

  const dispose = () => {
    disposed = true;
    cleanups.forEach((fn) => fn());
  };
  if (!live) return dispose;

  /* ---------- scroll scenes: sizes the CSS cannot read, as custom properties ---------- */
  {
    const boxes = [...root.querySelectorAll<HTMLElement>("[data-8b-box]")];
    measure(() => {
      const writes: Array<[HTMLElement, string, string]> = [];
      for (const element of boxes) {
        const section = element.closest<HTMLElement>("[data-8b-section]") ?? root;
        const own = box(element);
        const base = box(section);
        const values = {
          x: own.x - base.x, y: own.y - base.y, px: own.x, py: own.y, w: own.w, h: own.h,
          cw: element.clientWidth, ch: element.clientHeight, sw: element.scrollWidth, sh: element.scrollHeight,
        };
        for (const token of (element.getAttribute("data-8b-box") ?? "").trim().split(/\s+/)) {
          const [name, where] = token.split("@");
          const target = where === "section" ? section : element;
          for (const [key, value] of Object.entries(values)) {
            const rounded = Math.round(value * 100) / 100;
            writes.push([target, `--${name}-${key}`, `${rounded}px`], [target, `--${name}-${key}-n`, String(rounded)]);
          }
        }
      }
      for (const [target, name, value] of writes) target.style.setProperty(name, value);
    });
  }

  /* ---------- eased wheel scrolling, fine pointers only ---------- */
  if (matchMedia("(pointer: fine)").matches) {
    let target = window.scrollY;
    let current = window.scrollY;
    let last = 0;
    let running = false;
    const inner = (from: EventTarget | null, dy: number) => {
      for (let node = from instanceof Element ? from : null; node && node !== document.body && node !== document.documentElement; node = node.parentElement) {
        if (!/(auto|scroll)/.test(getComputedStyle(node).overflowY) || node.scrollHeight <= node.clientHeight) continue;
        if (dy > 0 ? node.scrollTop + node.clientHeight < node.scrollHeight - 1 : node.scrollTop > 0) return true;
      }
      return false;
    };
    const step = (now: number) => {
      current += (target - current) * (1 - Math.exp(-5.3 * Math.min(0.05, (now - last) / 1000)));
      last = now;
      if (Math.abs(target - current) < 0.5) current = target;
      window.scrollTo({ top: current, behavior: "instant" });
      if (current !== target) frame(step);
      else running = false;
    };
    cleanups.push(
      listen<WheelEvent>(window, "wheel", (event) => {
        if (event.ctrlKey || menuOpen() || Math.abs(event.deltaX) > Math.abs(event.deltaY) || inner(event.target, event.deltaY)) return;
        event.preventDefault();
        if (!running) target = current = window.scrollY;
        const unit = event.deltaMode === 1 ? 40 : event.deltaMode === 2 ? window.innerHeight : 1;
        target = Math.max(0, Math.min(document.documentElement.scrollHeight - window.innerHeight, target + event.deltaY * unit * 0.95));
        if (!running) {
          running = true;
          last = performance.now();
          frame(step);
        }
      }, { passive: false }),
    );
  }

  /* ---------- entrances: .is-in once an element's top passes its line in the viewport ---------- */
  {
    let pending = [...root.querySelectorAll<HTMLElement>("[data-8b-motion]")].map((element) => {
      const own = parseFloat(element.getAttribute("data-8b-enter") ?? "");
      return { element, y: 0, at: own >= 0 && own <= 100 ? own / 100 : 0.88 };
    });
    let queued = false;
    const check = () => {
      queued = false;
      pending = pending.filter((item) => {
        if (item.y >= window.scrollY + window.innerHeight * item.at) return true;
        item.element.classList.add("is-in");
        return false;
      });
    };
    const queue = () => {
      if (queued) return;
      queued = true;
      frame(check);
    };
    measure(() => {
      pending.forEach((item) => {
        item.y = box(item.element).y;
      });
      queue();
    });
    cleanups.push(listen(window, "scroll", queue, { passive: true }));
  }

  /* ---------- pause looping animations while they are offscreen ---------- */
  {
    const watch = new IntersectionObserver((entries) =>
      entries.forEach((entry) => entry.target.toggleAttribute("data-8b-off", !entry.isIntersecting)),
    );
    const watched = new WeakSet<Element>();
    const scan = () =>
      document.getAnimations().forEach((animation) => {
        const effect = animation.effect;
        if (!(effect instanceof KeyframeEffect) || animation.timeline !== document.timeline) return;
        const element = effect.target;
        if (!element || !root.contains(element) || watched.has(element)) return;
        if (effect.getTiming().iterations !== Infinity) return;
        watched.add(element);
        watch.observe(element);
      });
    scan();
    cleanups.push(listen(window, "load", scan), () => watch.disconnect());
  }

  return dispose;
}
