"use client";

/*
 * Okapi Bakehouse (/bakery): the behaviour of 8B's bakery template (MIT, see
 * app/bakery/CREDITS.md), ported from its inline scripts to one effect that cleans up
 * after itself, so client navigation and Strict Mode leave nothing behind.
 *
 * - nav hides on scroll down, phone menu overlay, demo forms show their thank-you line
 * - motion kit (only when motion is allowed and scroll-driven animations are supported,
 *   the same test that gates the motion CSS): eased wheel scrolling, "is-in" entrances,
 *   per-character headline split, offscreen pause for looping animations
 * - scenes that need measuring: review ribbon loop, oven list that swells at the
 *   middle of the screen, step-card deal, sticker burst, cake frame fill
 *
 * The markup is static HTML (OKAPI_MARKUP), so this code owns its DOM; on cleanup it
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

export function OkapiMotion({ rootId }: { rootId: string }) {
  useLayoutEffect(() => {
    const root = document.getElementById(rootId);
    if (!root) return;
    const pristine = root.innerHTML;
    const live =
      matchMedia("(prefers-reduced-motion: no-preference)").matches &&
      CSS.supports("animation-timeline: view()");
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
  const wheel = { stop() {}, start() {} };

  /* ---------- navigation ---------- */
  const nav = root.querySelector<HTMLElement>("#navigation");
  const toggle = nav?.querySelector<HTMLButtonElement>(".nav__toggle");
  const menu = root.querySelector<HTMLElement>("#menu");
  const close = menu?.querySelector<HTMLButtonElement>(".menu__close");
  if (nav && toggle && menu && close) {
    let last = window.scrollY;
    cleanups.push(
      listen(window, "scroll", () => {
        const y = window.scrollY;
        const d = y - last;
        last = y;
        if (d > 0 && y > 140) nav.classList.add("is-hidden");
        else if (d < 0) nav.classList.remove("is-hidden");
      }, { passive: true }),
    );
    const setOpen = (open: boolean) => {
      menu.hidden = !open;
      toggle.setAttribute("aria-expanded", String(open));
      if (open) {
        wheel.stop();
        close.focus();
      } else wheel.start();
    };
    cleanups.push(
      listen(toggle, "click", () => setOpen(true)),
      listen(close, "click", () => {
        setOpen(false);
        toggle.focus();
      }),
      listen<MouseEvent>(menu, "click", (event) => {
        if (event.target instanceof Element && event.target.closest("a")) setOpen(false);
      }),
      listen<KeyboardEvent>(document, "keydown", (event) => {
        if (event.key === "Escape" && !menu.hidden) {
          setOpen(false);
          toggle.focus();
        }
      }),
    );
  }

  /* ---------- demo forms: validate, thank, reset ---------- */
  for (const [formSel, statusSel] of [["#visit .vs__form", ".vs__status"], ["#footer .ft__news", ".ft__status"]]) {
    const form = root.querySelector<HTMLFormElement>(formSel);
    const status = form?.querySelector<HTMLElement>(statusSel);
    if (!form || !status) continue;
    cleanups.push(
      listen(form, "submit", (event) => {
        event.preventDefault();
        if (!form.reportValidity()) return;
        status.hidden = false;
        form.reset();
      }),
    );
  }

  const dispose = () => {
    disposed = true;
    cleanups.forEach((fn) => fn());
  };
  if (!live) return dispose;

  /* ---------- motion kit ---------- */
  const measures = new Set<Measure>();
  const safe = (fn: Measure) => {
    try {
      fn();
    } catch (error) {
      console.error("[okapi] measure failed", error);
    }
  };
  const realign = () =>
    document.getAnimations().forEach((animation) => {
      if (animation.timeline && animation.timeline !== document.timeline && animation.playState === "running") {
        animation.pause();
        animation.play();
      }
    });
  let remeasureQueued = false;
  const remeasure = () => {
    if (remeasureQueued) return;
    remeasureQueued = true;
    frame(() => {
      remeasureQueued = false;
      measures.forEach(safe);
      realign();
    });
  };
  const measure = (fn: Measure) => {
    measures.add(fn);
    safe(fn);
  };
  const setVars = (element: HTMLElement, vars: Record<string, string | number>) => {
    for (const [name, value] of Object.entries(vars)) element.style.setProperty(name, String(value));
  };
  const box = (element: HTMLElement) => {
    let x = 0;
    let y = 0;
    let node: Element | null = element;
    while (node instanceof HTMLElement) {
      x += node.offsetLeft;
      y += node.offsetTop;
      node = node.offsetParent;
    }
    return { x, y, w: element.offsetWidth, h: element.offsetHeight };
  };
  const scene = (id: string, fn: () => void) => {
    try {
      fn();
    } catch (error) {
      console.error(`[okapi] scene ${id} failed; its section stays static`, error);
    }
  };

  const number = () =>
    root.querySelectorAll<HTMLElement>("[data-8b-items]").forEach((group) => {
      let items: HTMLElement[];
      try {
        items = [...group.querySelectorAll<HTMLElement>(group.getAttribute("data-8b-items") ?? "")];
      } catch {
        return;
      }
      items.forEach((item, index) => {
        item.style.setProperty("--i", String(index));
        item.style.setProperty("--n", String(items.length));
      });
    });
  number();
  measures.add(number);
  frame(realign);
  const resize = new ResizeObserver(remeasure);
  resize.observe(root);
  cleanups.push(() => resize.disconnect(), listen(window, "load", remeasure));
  document.fonts.ready.then(() => !disposed && remeasure());

  /* eased wheel scrolling, fine pointers only */
  if (matchMedia("(pointer: fine)").matches) {
    let target = window.scrollY;
    let current = window.scrollY;
    let last = 0;
    let running = false;
    let paused = false;
    const inner = (start: EventTarget | null, dy: number) => {
      for (let node = start instanceof Element ? start : null; node && node !== document.body && node !== document.documentElement; node = node.parentElement) {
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
        if (paused || event.ctrlKey || Math.abs(event.deltaX) > Math.abs(event.deltaY) || inner(event.target, event.deltaY)) return;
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
    wheel.stop = () => {
      paused = true;
    };
    wheel.start = () => {
      paused = false;
    };
  }

  /* entrances: add .is-in once an element's top passes 88% of the viewport */
  {
    let pending = [...root.querySelectorAll<HTMLElement>("[data-8b-motion]")].map((element) => {
      const own = /^(\d{1,3}(?:\.\d+)?)%$/.exec((element.getAttribute("data-8b-enter") ?? "").trim());
      return { element, y: 0, at: own && Number(own[1]) <= 100 ? Number(own[1]) / 100 : 0.88 };
    });
    let queued = false;
    const check = () => {
      queued = false;
      pending = pending.filter((item) => {
        if (item.y > window.scrollY + window.innerHeight * item.at) return true;
        item.element.classList.add("is-in");
        return false;
      });
    };
    const queue = () => {
      if (!queued) {
        queued = true;
        frame(check);
      }
    };
    measure(() => {
      pending.forEach((item) => {
        item.y = box(item.element).y;
      });
      queue();
    });
    cleanups.push(listen(window, "scroll", queue, { passive: true }));
  }

  /* headline split into words and characters (data-8b-split="chars" | "words") */
  {
    const sheet = new CSSStyleSheet();
    sheet.replaceSync(".kit-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}");
    document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];
    cleanups.push(() => {
      document.adoptedStyleSheets = document.adoptedStyleSheets.filter((s) => s !== sheet);
    });
    const segmenter = new Intl.Segmenter(undefined, { granularity: "grapheme" });
    const span = (className: string, text?: string) => {
      const element = document.createElement("span");
      element.className = className;
      if (text !== undefined) element.textContent = text;
      return element;
    };
    const split = (element: HTMLElement) => {
      const mode = element.getAttribute("data-8b-split");
      const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
      const texts: Text[] = [];
      while (walker.nextNode()) if (walker.currentNode instanceof Text) texts.push(walker.currentNode);
      let index = 0;
      for (const node of texts) {
        const fragment = document.createDocumentFragment();
        for (const piece of node.data.split(/(\s+)/)) {
          if (!piece) continue;
          if (/^\s+$/.test(piece)) {
            fragment.append(piece);
            continue;
          }
          const word = span("w");
          if (mode === "chars") {
            word.setAttribute("aria-hidden", "true");
            for (const { segment } of segmenter.segment(piece)) {
              const c = span("c", segment);
              c.style.setProperty("--i", String(index++));
              word.append(c);
            }
          } else {
            word.textContent = piece;
            if (mode === "words") word.style.setProperty("--i", String(index++));
          }
          fragment.append(word);
        }
        node.replaceWith(fragment);
      }
      if (mode === "chars") element.append(span("kit-sr", (element.textContent ?? "").replace(/\s+/g, " ").trim()));
      element.style.setProperty("--n", String(index));
    };
    const queue: HTMLElement[] = [];
    let busy = false;
    const drain = () => {
      if (busy || disposed) return;
      const element = queue.shift();
      if (!element) return;
      busy = true;
      window.setTimeout(() => {
        if (disposed) return;
        try {
          split(element);
        } catch (error) {
          console.error("[okapi] split failed", error);
        }
        busy = false;
        drain();
      }, 0);
    };
    const near = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting || !(entry.target instanceof HTMLElement)) return;
          near.unobserve(entry.target);
          queue.push(entry.target);
          drain();
        }),
      { rootMargin: "100% 0px 100% 0px" },
    );
    cleanups.push(() => near.disconnect());
    document.fonts.ready.then(() => {
      if (!disposed) root.querySelectorAll("[data-8b-split]").forEach((element) => near.observe(element));
    });
  }

  /* pause looping animations while they are offscreen */
  {
    const sheet = new CSSStyleSheet();
    sheet.replaceSync("[data-8b-off],[data-8b-off]::before,[data-8b-off]::after{animation-play-state:paused!important}");
    document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];
    const watch = new IntersectionObserver((entries) =>
      entries.forEach((entry) => entry.target.toggleAttribute("data-8b-off", !entry.isIntersecting)),
    );
    const watched = new WeakSet<Element>();
    const scan = () =>
      document.getAnimations().forEach((animation) => {
        const effect = animation.effect;
        if (!(effect instanceof KeyframeEffect)) return;
        const element = effect.target;
        if (!element || !root.contains(element) || watched.has(element)) return;
        if (effect.getTiming().iterations !== Infinity || animation.timeline !== document.timeline) return;
        watched.add(element);
        watch.observe(element);
      });
    scan();
    cleanups.push(
      listen(window, "load", scan),
      listen(document, "animationstart", scan, { capture: true }),
      () => watch.disconnect(),
      () => {
        document.adoptedStyleSheets = document.adoptedStyleSheets.filter((s) => s !== sheet);
      },
    );
  }

  /* progress of an element through the viewport, e.g. "top bottom" -> "bottom top" */
  const track = (element: HTMLElement, from: string, to: string, fn: (progress: number) => void) => {
    const named: Record<string, number> = { top: 0, center: 0.5, bottom: 1 };
    const point = (text: string) => text.trim().split(/\s+/).map((word) => named[word] ?? parseFloat(word) / 100);
    const [s0, v0] = point(from);
    const [s1, v1] = point(to);
    let queued = false;
    const run = () => {
      queued = false;
      const rect = element.getBoundingClientRect();
      const vh = window.innerHeight;
      const d0 = rect.top + rect.height * s0 - vh * v0;
      const d1 = rect.top + rect.height * s1 - vh * v1;
      fn(d1 === d0 ? (d0 <= 0 ? 1 : 0) : Math.min(1, Math.max(0, -d0 / (d1 - d0))));
    };
    cleanups.push(
      listen(window, "scroll", () => {
        if (!queued) {
          queued = true;
          frame(run);
        }
      }, { passive: true }),
    );
    measure(run);
  };

  /* ---------- scenes ---------- */
  scene("scissor", () => {
    // Duplicate each review row so the ribbons loop without a gap.
    root.querySelectorAll<HTMLElement>("#reviews > .rv__band > .rv__track").forEach((track) => {
      const row = track.querySelector<HTMLElement>(":scope > ul:nth-of-type(1)");
      if (!row) return;
      const copy = row.cloneNode(true);
      if (!(copy instanceof HTMLElement)) return;
      copy.setAttribute("aria-hidden", "true");
      copy.removeAttribute("data-8b-items");
      track.append(copy);
    });
  });

  scene("oven-dial", () => {
    const section = root.querySelector<HTMLElement>("#oven");
    if (!section) return;
    const items = [...section.querySelectorAll<HTMLElement>(".ov__item")];
    const ranges = items.map((item) => {
      const range = document.createRange();
      range.selectNodeContents(item);
      return range;
    });
    const zero = () => items.map(() => 0);
    const offsets = zero();
    const narrow = zero();
    const half = zero();
    const full = zero();
    const written: Record<string, string[]> = { "--ov-k": [], "--ov-q": [], "--ov-s": [] };
    const steps = 20;
    let viewport = window.innerHeight;
    let origin = 0;
    const write = (i: number, name: string, value: string) => {
      if (written[name][i] === value) return;
      written[name][i] = value;
      items[i].style.setProperty(name, value);
    };
    const width = (i: number, t: number) =>
      narrow[i] * (1 - t) * (1 - 2 * t) + 4 * half[i] * t * (1 - t) + full[i] * t * (2 * t - 1);
    const update = () => {
      const top = origin - window.scrollY;
      const middle = viewport * 0.5;
      const reach = viewport * 0.34;
      items.forEach((_, i) => {
        const d = Math.max(0, 1 - Math.abs(top + offsets[i] - middle) / reach);
        const k = d * d * (3 - 2 * d);
        const q = Math.round(k * steps) / steps;
        write(i, "--ov-k", k.toFixed(2));
        write(i, "--ov-q", q.toFixed(2));
        write(i, "--ov-s", (width(i, k) / width(i, q)).toFixed(4));
      });
    };
    measure(() => {
      section.removeAttribute("data-dial");
      viewport = window.innerHeight;
      const base = section.getBoundingClientRect().top;
      origin = Math.round(base + window.scrollY);
      const boxes = items.map((item) => item.getBoundingClientRect());
      ranges.forEach((range, i) => {
        full[i] = range.getBoundingClientRect().width;
      });
      boxes.forEach((rect, i) => {
        offsets[i] = rect.top - base + rect.height / 2;
        items[i].style.setProperty("--ov-h", rect.height.toFixed(2) + "px");
        write(i, "--ov-s", "1");
        write(i, "--ov-q", "0.00");
      });
      section.setAttribute("data-dial", "");
      ranges.forEach((range, i) => {
        narrow[i] = range.getBoundingClientRect().width;
      });
      items.forEach((_, i) => write(i, "--ov-q", "0.50"));
      ranges.forEach((range, i) => {
        half[i] = range.getBoundingClientRect().width;
      });
      items.forEach((_, i) => {
        if (!(narrow[i] > 0 && half[i] > 0 && full[i] > 0)) narrow[i] = half[i] = full[i] = 1;
      });
      update();
    });
    track(section, "top bottom", "bottom top", update);
  });

  scene("deal", () => {
    const fan = root.querySelector<HTMLElement>("#steps .st__fan");
    if (!fan) return;
    const cards = [...fan.querySelectorAll<HTMLElement>(".st__card")];
    measure(() =>
      cards.forEach((card) =>
        setVars(card, { "--steps-deal-x": fan.offsetWidth / 2 - (card.offsetLeft + card.offsetWidth / 2) + "px" }),
      ),
    );
  });

  scene("stickers", () => {
    const section = root.querySelector<HTMLElement>("#why");
    const mark = section?.querySelector<HTMLElement>(".wy__mark");
    if (!section || !mark) return;
    const stickers = [...section.querySelectorAll<HTMLElement>(".wy__sticker")];
    measure(() =>
      stickers.forEach((el) =>
        setVars(el, {
          "--why-from-x": mark.offsetLeft + mark.offsetWidth / 2 - (el.offsetLeft + el.offsetWidth / 2) + "px",
          "--why-from-y": mark.offsetTop + mark.offsetHeight / 2 - (el.offsetTop + el.offsetHeight / 2) + "px",
        }),
      ),
    );
  });

  scene("frame", () => {
    const section = root.querySelector<HTMLElement>("#cakes");
    const frameEl = section?.querySelector<HTMLElement>(".ck__frame");
    const fill = section?.querySelector<HTMLElement>(".ck__fill");
    const card = section?.querySelector<HTMLElement>(".ck__card");
    if (!section || !frameEl || !fill || !card) return;
    const around = [...section.querySelectorAll<HTMLElement>(".ck__quote, .ck__platter")];
    measure(() => {
      setVars(fill, {
        "--cakes-tight-top": card.offsetTop - 18 + "px",
        "--cakes-tight-left": card.offsetLeft - 18 + "px",
        "--cakes-tight-right": frameEl.offsetWidth - card.offsetLeft - card.offsetWidth - 18 + "px",
        "--cakes-tight-bottom": frameEl.offsetHeight - card.offsetTop - card.offsetHeight - 18 + "px",
      });
      around.forEach((el) =>
        setVars(el, {
          "--cakes-from-x": (card.offsetLeft + card.offsetWidth / 2 - (el.offsetLeft + el.offsetWidth / 2)) * 0.8 + "px",
          "--cakes-from-y": (card.offsetTop + card.offsetHeight / 2 - (el.offsetTop + el.offsetHeight / 2)) * 0.8 + "px",
        }),
      );
    });
  });

  return dispose;
}
