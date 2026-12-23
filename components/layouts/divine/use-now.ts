"use client";

import { useSyncExternalStore } from "react";

const subscribe = (tick: () => void) => {
  const timer = setInterval(tick, 20_000);
  return () => clearInterval(timer);
};
const minute = () => Math.floor(Date.now() / 60_000) * 60_000;

/** The current minute, or null while the page is still the server's HTML. */
export const useNow = () => useSyncExternalStore<number | null>(subscribe, minute, () => null);
