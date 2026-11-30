"use client";

// Shared selection for the hero finder and the moon calendar: picking a
// location in one moves the other. A tiny external store, no context needed.

import { useEffect, useState, useSyncExternalStore } from "react";
import type { LocationSlug } from "@/lib/layouts/shambala-locations";

export type LocationChoice = LocationSlug | "all";

interface Selection {
  location: LocationChoice;
  /** Course id (`<slug>-<start>`) picked in the calendar or the finder. */
  courseId: string | null;
}

let state: Selection = { location: "all", courseId: null };
const listeners = new Set<() => void>();

function emit() {
  for (const l of listeners) l();
}

export function setLocation(location: LocationChoice) {
  if (state.location === location && state.courseId === null) return;
  state = { location, courseId: null };
  emit();
}

export function setCourse(location: LocationChoice, courseId: string | null) {
  state = { location, courseId };
  emit();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

const SERVER: Selection = { location: "all", courseId: null };

export function useSelection(): Selection {
  return useSyncExternalStore(
    subscribe,
    () => state,
    () => SERVER,
  );
}

/** "Now", resolved after mount (so prerendered HTML never goes stale) and refreshed every `everyMs`. */
export function useNow(everyMs = 60_000): Date | null {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const id = window.setInterval(tick, everyMs);
    return () => window.clearInterval(id);
  }, [everyMs]);
  return now;
}
