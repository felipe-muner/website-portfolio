"use client";

import Link from "next/link";
import { MoonGlyph } from "@/components/layouts/moonday/moon";
import { day, moonEvents, nightPhase, offerLabel, openCourses, rangeLabel, shortDate, statusOf } from "@/lib/layouts/shambala-dates";
import type { LocationSlug } from "@/lib/layouts/shambala-locations";
import { BASE } from "@/lib/layouts/shambala";
import { formatMoney, fromPrice } from "@/lib/layouts/shambala-locations";
import { useNow } from "./store";

/** Every open course across the six locations, soonest first (Dates & Rates). */
export function AllDatesTable() {
  const now = useNow();
  const courses = openCourses("all", now);
  return (
    <div className="lcs-surface overflow-x-auto !p-0">
      <table className="w-full min-w-[680px] border-collapse text-left text-[15px]">
        <thead>
          <tr className="lcs-t5 lcs-muted">
            <th className="px-6 py-4 font-medium">Dates</th>
            <th className="px-3 py-4 font-medium">Location</th>
            <th className="px-3 py-4 font-medium">Season</th>
            <th className="px-3 py-4 font-medium">From</th>
            <th className="px-6 py-4 font-medium" />
          </tr>
        </thead>
        <tbody>
          {courses.map((c) => {
            const status = now ? statusOf(c, now) : "upcoming";
            const offer = offerLabel(c, now);
            return (
              <tr key={c.id} className="lcs-rule">
                <td className="px-6 py-4">
                  <span className="flex items-center gap-3">
                    <MoonGlyph phase={nightPhase(day(c.start))} size={22} light="#3c6115" dark="#e3e7d8" />
                    <strong className="font-semibold">{rangeLabel(c)}</strong>
                  </span>
                </td>
                <td className="px-3 py-4">
                  <span className="flex items-center gap-2">
                    <i className="inline-block size-2.5 rounded-full" style={{ background: c.location.accent }} />
                    {c.location.place}
                  </span>
                </td>
                <td className="px-3 py-4">
                  <span className="flex flex-wrap gap-1.5">
                    {status === "running" && <span className="lcs-chip">In progress</span>}
                    {c.season && <span className="lcs-chip">{c.season}</span>}
                    {offer && <span className="lcs-chip lcs-chip--accent">{offer}</span>}
                  </span>
                </td>
                <td className="px-3 py-4 whitespace-nowrap">{formatMoney(fromPrice(c.location), c.location.currency)}</td>
                <td className="px-6 py-4 text-right">
                  {status === "upcoming" && (
                    <Link className="lcs-link whitespace-nowrap" href={`${BASE}/locations/${c.location.slug}?date=${c.start}#book`}>
                      Book
                    </Link>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

/** A location's open dates, each with its season, offers and full-moon night. */
export function DatesList({ slug }: { slug: LocationSlug }) {
  const now = useNow();
  const courses = openCourses(slug, now);
  return (
    <ul className="grid gap-3">
      {courses.map((c) => {
        const status = now ? statusOf(c, now) : "upcoming";
        const full = moonEvents(c).find((e) => e.name === "Full moon");
        const offer = offerLabel(c, now);
        return (
          <li key={c.id} className="lcs-surface !p-5 grid items-center gap-3 sm:grid-cols-[auto_1fr_auto]">
            <MoonGlyph phase={nightPhase(day(c.start))} size={40} light="#3c6115" dark="#e3e7d8" />
            <div>
              <p className="lcs-t4">{rangeLabel(c)}</p>
              <p className="mt-1 flex flex-wrap gap-2">
                {status === "running" && <span className="lcs-chip">In progress</span>}
                {c.season && <span className="lcs-chip">{c.season}</span>}
                {offer && <span className="lcs-chip lcs-chip--accent">{offer}</span>}
                {full && <span className="lcs-chip">Full moon {shortDate(full.date)} · day {full.dayOfCourse}</span>}
              </p>
            </div>
            {status === "upcoming" ? (
              <Link href={`?date=${c.start}#book`} scroll={false} className="lcs-link justify-self-start text-[15px] sm:justify-self-end" onClick={() => document.getElementById("book")?.scrollIntoView({ behavior: "smooth" })}>
                Book these dates
              </Link>
            ) : (
              <span className="lcs-t5 lcs-muted">Running now</span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
