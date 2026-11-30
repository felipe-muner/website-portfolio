// Course-date and moon helpers for the La Casa Shambala moon calendar.

import { moonPhase, moonPhaseName } from "./moon";
import type { MoonPhaseName } from "./moon";
import { BLACK_FRIDAY } from "./shambala";
import { SHAMBALA_LOCATIONS } from "./shambala-locations";
import type { CourseDate, LocationSlug, ShambalaLocation } from "./shambala-locations";

const DAY_MS = 86_400_000;

/** A calendar day at local noon, so DST shifts never move it to another date. */
export function day(iso: string): Date {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d, 12);
}

export function isoOf(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function addDays(date: Date, n: number): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + n, 12);
}

export function daysBetween(a: Date, b: Date): number {
  return Math.round((b.getTime() - a.getTime()) / DAY_MS);
}

export interface Course extends CourseDate {
  id: string;
  location: ShambalaLocation;
}

export type CourseStatus = "past" | "running" | "upcoming";

export function statusOf(course: CourseDate, today: Date): CourseStatus {
  const t = isoOf(today);
  if (course.end < t) return "past";
  if (course.start <= t) return "running";
  return "upcoming";
}

export function coursesOf(loc: ShambalaLocation): Course[] {
  return loc.dates.map((d) => ({ ...d, id: `${loc.slug}-${d.start}`, location: loc }));
}

export const ALL_COURSES: Course[] = SHAMBALA_LOCATIONS.flatMap(coursesOf).sort((a, b) => a.start.localeCompare(b.start));

/** Courses that have not ended yet, soonest first; `null` today keeps every date (pre-hydration). */
export function openCourses(slug: LocationSlug | "all", today: Date | null): Course[] {
  const list = slug === "all" ? ALL_COURSES : ALL_COURSES.filter((c) => c.location.slug === slug);
  return today ? list.filter((c) => statusOf(c, today) !== "past") : list;
}

/** The next course that has not started yet (falls back to a running one). */
export function nextCourse(slug: LocationSlug | "all", today: Date | null): Course | undefined {
  const open = openCourses(slug, today);
  if (!today) return open[0];
  return open.find((c) => statusOf(c, today) === "upcoming") ?? open[0];
}

/** Black Friday saving for a course start, while the sale runs. */
export function blackFridaySaving(course: CourseDate, now: Date | null): number | undefined {
  if (!now || now.getTime() >= Date.parse(BLACK_FRIDAY.endsAt)) return undefined;
  return BLACK_FRIDAY.starts[course.start];
}

/** The one offer to print next to a course: Black Friday while it runs, else the site's own note. */
export function offerLabel(course: CourseDate, now: Date | null): string | undefined {
  const saving = blackFridaySaving(course, now);
  return saving ? `Black Friday −€${saving}` : course.note;
}

/** Evening phase (21:00), the moon you would actually see that night. */
export function nightPhase(date: Date): number {
  return moonPhase(new Date(date.getFullYear(), date.getMonth(), date.getDate(), 21));
}

export interface MoonEvent {
  date: Date;
  name: "New moon" | "First quarter" | "Full moon" | "Last quarter";
  /** 1-based day of the course. */
  dayOfCourse: number;
}

const MAJOR: { target: number; name: MoonEvent["name"] }[] = [
  { target: 0, name: "New moon" },
  { target: 0.25, name: "First quarter" },
  { target: 0.5, name: "Full moon" },
  { target: 0.75, name: "Last quarter" },
];

/** The four major phases that fall inside a course, on the night closest to each. */
export function moonEvents(course: CourseDate): MoonEvent[] {
  const start = day(course.start);
  const length = daysBetween(start, day(course.end)) + 1;
  const events: MoonEvent[] = [];
  for (const { target, name } of MAJOR) {
    let best = -1;
    let bestDist = 1;
    for (let i = 0; i < length; i++) {
      const p = nightPhase(addDays(start, i));
      const dist = Math.min(Math.abs(p - target), 1 - Math.abs(p - target));
      if (dist < bestDist) {
        bestDist = dist;
        best = i;
      }
    }
    // Only count it if the phase actually happens within the span (± half a day).
    if (best >= 0 && bestDist < 0.6 / 29.53) events.push({ date: addDays(start, best), name, dayOfCourse: best + 1 });
  }
  return events.sort((a, b) => a.date.getTime() - b.date.getTime());
}

/** Is this date the night closest to a full or new moon? */
export function majorPhaseOn(date: Date): "Full" | "New" | null {
  const p = nightPhase(date);
  const prev = nightPhase(addDays(date, -1));
  const next = nightPhase(addDays(date, 1));
  const dist = (x: number, t: number) => Math.min(Math.abs(x - t), 1 - Math.abs(x - t));
  if (dist(p, 0.5) <= dist(prev, 0.5) && dist(p, 0.5) < dist(next, 0.5) && dist(p, 0.5) < 0.04) return "Full";
  if (dist(p, 0) <= dist(prev, 0) && dist(p, 0) < dist(next, 0) && dist(p, 0) < 0.04) return "New";
  return null;
}

export function phaseNameOn(date: Date): MoonPhaseName {
  return moonPhaseName(nightPhase(date));
}

const MONTHS_SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MONTHS_LONG = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const WEEKDAYS_SHORT = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function monthLabel(year: number, month: number): string {
  return `${MONTHS_LONG[month]} ${year}`;
}

export function shortDate(date: Date): string {
  return `${WEEKDAYS_SHORT[date.getDay()]} ${date.getDate()} ${MONTHS_SHORT[date.getMonth()]}`;
}

/** "11 – 28 Dec 2026", "30 Jan – 16 Feb 2027", "30 Nov 2026 – 17 Dec 2026" across years. */
export function rangeLabel(course: CourseDate): string {
  const a = day(course.start);
  const b = day(course.end);
  if (a.getFullYear() !== b.getFullYear()) {
    return `${a.getDate()} ${MONTHS_SHORT[a.getMonth()]} ${a.getFullYear()} – ${b.getDate()} ${MONTHS_SHORT[b.getMonth()]} ${b.getFullYear()}`;
  }
  if (a.getMonth() === b.getMonth()) return `${a.getDate()} – ${b.getDate()} ${MONTHS_SHORT[b.getMonth()]} ${b.getFullYear()}`;
  return `${a.getDate()} ${MONTHS_SHORT[a.getMonth()]} – ${b.getDate()} ${MONTHS_SHORT[b.getMonth()]} ${b.getFullYear()}`;
}

/** Monday-first month grid: leading nulls, then every day of the month. */
export function monthCells(year: number, month: number): (Date | null)[] {
  const first = new Date(year, month, 1, 12);
  const lead = (first.getDay() + 6) % 7;
  const count = new Date(year, month + 1, 0).getDate();
  return [...Array.from({ length: lead }, () => null), ...Array.from({ length: count }, (_, i) => new Date(year, month, i + 1, 12))];
}
