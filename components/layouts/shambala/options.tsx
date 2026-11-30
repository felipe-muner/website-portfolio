"use client";

import Image from "next/image";
import { MoonGlyph } from "@/components/layouts/moonday/moon";
import { day, nextCourse, nightPhase, offerLabel, phaseNameOn, rangeLabel } from "@/lib/layouts/shambala-dates";
import type { Course } from "@/lib/layouts/shambala-dates";
import { SHAMBALA_LOCATIONS, formatMoney } from "@/lib/layouts/shambala-locations";
import type { ShambalaLocation } from "@/lib/layouts/shambala-locations";
import type { DropdownOption } from "./dropdown";

const SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function shortStart(c: Course): string {
  const d = day(c.start);
  return `${d.getDate()} ${SHORT[d.getMonth()]}`;
}

/** Locations with a photo, region and the next start date; optional "all" first. */
export function locationOptions(now: Date | null, allLabel?: string): DropdownOption[] {
  const list: DropdownOption[] = SHAMBALA_LOCATIONS.map((l) => {
    const next = nextCourse(l.slug, now);
    return {
      value: l.slug,
      label: l.name,
      sub: `${l.venue} · ${l.country}`,
      lead: (
        <span className="lcs-dd__thumb">
          <Image src={l.card} alt="" width={42} height={42} />
        </span>
      ),
      trail: next ? `Next ${shortStart(next)}` : undefined,
    };
  });
  if (!allLabel) return list;
  const next = nextCourse("all", now);
  return [
    {
      value: "all",
      label: allLabel,
      sub: "Thailand, Portugal & Spain",
      lead: (
        <span className="lcs-dd__stack" aria-hidden>
          {SHAMBALA_LOCATIONS.slice(0, 3).map((l) => (
            <span key={l.slug}>
              <Image src={l.card} alt="" width={26} height={26} />
            </span>
          ))}
        </span>
      ),
      trail: next ? `Next ${shortStart(next)}` : undefined,
    },
    ...list,
  ];
}

/** Course dates with the arrival-night moon, season and offer. */
export function courseOptions(
  courses: Course[],
  now: Date | null,
  { showPlace = false, byId = false, firstLabel }: { showPlace?: boolean; byId?: boolean; firstLabel?: string } = {},
): DropdownOption[] {
  const list = courses.map((c) => {
    const offer = offerLabel(c, now);
    const bits = [showPlace ? c.location.name : null, c.season ?? null, offer ?? null].filter((b): b is string => b !== null);
    return {
      value: byId ? c.id : c.start,
      label: rangeLabel(c),
      sub: bits.length ? bits.join(" · ") : `Arrive under a ${phaseNameOn(day(c.start)).toLowerCase()}`,
      lead: (
        <span className="lcs-dd__thumb lcs-dd__thumb--night">
          <MoonGlyph phase={nightPhase(day(c.start))} size={26} light="#f5f4f0" dark="#34432a" title={`Arrival night: ${phaseNameOn(day(c.start))}`} />
        </span>
      ),
    };
  });
  return firstLabel ? [{ value: "", label: firstLabel, sub: "The soonest training that has not started" }, ...list] : list;
}

/** The price line that applies to a course: its season, else its year, else none. */
function priceFor(prices: { label: string; amount: number }[], course?: Course): { label: string; amount: number } | undefined {
  if (!course) return undefined;
  const year = course.start.slice(0, 4);
  return (course.season && prices.find((x) => x.label === course.season)) || prices.find((x) => x.label.includes(year)) || (prices.length === 1 ? prices[0] : undefined);
}

/** Room packages with photo and the price for the chosen course (or "from" the lowest). */
export function roomOptions(loc: ShambalaLocation, course?: Course, firstLabel?: string): DropdownOption[] {
  const list = loc.packages.map((p) => {
    const exact = priceFor(p.prices, course);
    const line = exact ?? p.prices.reduce((a, b) => (b.amount < a.amount ? b : a));
    return {
      value: p.name,
      label: p.name,
      sub: `${p.basis}${p.detail ? ` · ${p.detail}` : ""}`,
      lead: (
        <span className="lcs-dd__thumb lcs-dd__thumb--sq">
          <Image src={p.image} alt="" width={48} height={40} />
        </span>
      ),
      trail: `${exact ? "" : "from "}${formatMoney(line.amount, loc.currency)}`,
    };
  });
  return firstLabel ? [{ value: "", label: firstLabel, sub: "We’ll suggest what is free on your dates" }, ...list] : list;
}

/** Plain text options (no thumbnails). */
export function textOptions(values: string[], firstLabel?: string): DropdownOption[] {
  const list = values.map((v) => ({ value: v, label: v }));
  return firstLabel ? [{ value: "", label: firstLabel }, ...list] : list;
}
