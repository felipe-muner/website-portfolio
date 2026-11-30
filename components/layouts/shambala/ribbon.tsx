"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { BASE, BLACK_FRIDAY } from "@/lib/layouts/shambala";
import { Icon } from "./icons";
import { useNow } from "./store";

export function useCountdown(endsAt: string, tickMs = 1000) {
  const now = useNow(tickMs);
  if (!now) return null;
  const ms = Date.parse(endsAt) - now.getTime();
  if (ms <= 0) return { done: true, d: 0, h: 0, m: 0, s: 0 };
  return {
    done: false,
    d: Math.floor(ms / 86_400_000),
    h: Math.floor(ms / 3_600_000) % 24,
    m: Math.floor(ms / 60_000) % 60,
    s: Math.floor(ms / 1000) % 60,
  };
}

/** Floating Black Friday pill, gone once the sale ends or is dismissed. */
export function BlackFridayRibbon() {
  const left = useCountdown(BLACK_FRIDAY.endsAt);
  const [closed, setClosed] = useState(false);
  const [past, setPast] = useState(false);
  useEffect(() => {
    const onScroll = () => setPast(window.scrollY > window.innerHeight * 0.85);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  if (!left || left.done || closed || !past) return null;
  return (
    <div className="lcs-ribbon" role="status">
      <Link href={`${BASE}/offers#black-friday`} className="flex items-center gap-3">
        <span>{BLACK_FRIDAY.banner}</span>
        <span className="lcs-ribbon__time">
          {left.d}d {String(left.h).padStart(2, "0")}h {String(left.m).padStart(2, "0")}m left
        </span>
        <span className="lcs-btn__icon !h-[34px] !w-[34px]">
          <Icon name="arrow" />
        </span>
      </Link>
      <button type="button" className="lcs-icon lcs-ribbon__close" aria-label="Dismiss offer" onClick={() => setClosed(true)}>
        <Icon name="close" />
      </button>
    </div>
  );
}

/** Days / hours / minutes / seconds boxes for the offers page. */
export function Countdown({ endsAt, endedText }: { endsAt: string; endedText: string }) {
  const left = useCountdown(endsAt);
  if (!left) return <div className="h-[92px]" />;
  if (left.done) return <p className="lcs-t4">{endedText}</p>;
  const parts = [
    { v: left.d, l: "Days" },
    { v: left.h, l: "Hours" },
    { v: left.m, l: "Minutes" },
    { v: left.s, l: "Seconds" },
  ];
  return (
    <div className="grid grid-cols-4 gap-3" role="timer" aria-label="Time left on the offer">
      {parts.map((p) => (
        <div key={p.l} className="lcs-surface !p-4 text-center">
          <p className="font-[family-name:var(--display)] text-[clamp(32px,4vw,52px)] leading-none tabular-nums">{String(p.v).padStart(2, "0")}</p>
          <p className="lcs-t5 lcs-muted mt-2">{p.l}</p>
        </div>
      ))}
    </div>
  );
}
