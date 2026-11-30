"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { BASE, NAV_GROUPS, SHAMBALA } from "@/lib/layouts/shambala";
import { Icon } from "./icons";

export function ShambalaNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [lastPath, setLastPath] = useState(pathname);

  // Close the menu when the route changes (derived during render, no effect).
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (y < 240 || y < last - 4) setHidden(false);
      else if (y > last + 4) setHidden(true);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <header>
      <div className="lcs-nav" data-hidden={hidden && !open}>
        <Link href={BASE} className="lcs-btn2 lcs-nav__brand" aria-label={`${SHAMBALA.name} home`}>
          <span className="lcs-mark text-[var(--c2)]" aria-hidden />
          <span>{SHAMBALA.name}</span>
        </Link>
        <div className="lcs-nav__end">
          <Link href={`${BASE}/dates`} className="lcs-btn2 lcs-nav__book">
            <span className="lcs-btn2__label">
              <span className="lcs-btn2__text">Book a training</span>
            </span>
            <Icon name="arrow" className="lcs-btn2__arrow" />
          </Link>
          <button type="button" className="lcs-icon lcs-nav__menu" aria-expanded={open} aria-controls="lcs-menu" aria-label="Open menu" onClick={() => setOpen(true)}>
            <Icon name="menu" />
          </button>
        </div>
      </div>

      {open && (
        <div id="lcs-menu" className="lcs-overlay" role="dialog" aria-modal="true" aria-label="Menu" onClick={(e) => e.target === e.currentTarget && setOpen(false)}>
          <div className="lcs-overlay__panel on-dark">
            <button ref={closeRef} type="button" className="lcs-icon lcs-overlay__close" aria-label="Close menu" onClick={() => setOpen(false)}>
              <Icon name="close" />
            </button>
            <div className="grid gap-6">
              <Link href={BASE} className="lcs-overlay__home">
                Home
              </Link>
              <nav className="lcs-overlay__groups" aria-label="Site">
                {NAV_GROUPS.map((g) => (
                  <div key={g.title} className="lcs-overlay__group">
                    <h2>{g.title}</h2>
                    {g.links.map((l) =>
                      l.external ? (
                        <a key={l.href} href={l.href} target="_blank" rel="noreferrer">
                          {l.label} ↗
                        </a>
                      ) : (
                        <Link key={l.href} href={l.href}>
                          {l.label}
                        </Link>
                      ),
                    )}
                  </div>
                ))}
              </nav>
            </div>
            <div className="lcs-overlay__foot">
              <Image src="/img/shambala/brand/logo-white.webp" alt={SHAMBALA.name} width={72} height={72} />
              <span className="flex flex-wrap gap-6">
                <a className="lcs-link" href={`mailto:${SHAMBALA.email}`}>
                  {SHAMBALA.email}
                </a>
                <a className="lcs-link" href={SHAMBALA.phoneHref}>
                  {SHAMBALA.phone}
                </a>
              </span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
