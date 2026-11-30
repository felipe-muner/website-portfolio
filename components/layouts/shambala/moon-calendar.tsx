"use client";

import Link from "next/link";
import { useState } from "react";
import { MoonGlyph } from "@/components/layouts/moonday/moon";
import { BASE } from "@/lib/layouts/shambala";
import {
  addDays,
  day,
  daysBetween,
  isoOf,
  majorPhaseOn,
  monthCells,
  monthLabel,
  moonEvents,
  nextCourse,
  nightPhase,
  offerLabel,
  openCourses,
  phaseNameOn,
  rangeLabel,
  shortDate,
  statusOf,
} from "@/lib/layouts/shambala-dates";
import type { Course } from "@/lib/layouts/shambala-dates";
import { SHAMBALA_LOCATIONS, formatMoney, fromPrice } from "@/lib/layouts/shambala-locations";
import type { LocationSlug } from "@/lib/layouts/shambala-locations";
import { Dropdown } from "./dropdown";
import { Icon } from "./icons";
import { locationOptions } from "./options";
import { setCourse, setLocation, useNow, useSelection } from "./store";
import type { LocationChoice } from "./store";

const DOW = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const MOON_LIGHT = "#f5f4f0";
const MOON_DARK = "#2e3b22";

interface View {
  y: number;
  m: number;
  /** The course this view was opened for; a new course re-centres the month. */
  for: string | null;
}

function monthOf(course: Course | undefined, today: Date | null): Pick<View, "y" | "m"> {
  const d = course ? day(course.start) : (today ?? new Date(2026, 10, 28, 12));
  return { y: d.getFullYear(), m: d.getMonth() };
}

function covers(course: Course, iso: string): boolean {
  return course.start <= iso && iso <= course.end;
}

export function MoonCalendar({ lock }: { lock?: LocationSlug }) {
  const now = useNow();
  const shared = useSelection();
  const [local, setLocal] = useState<string | null>(null);

  const location: LocationChoice = lock ?? shared.location;
  const pickedId = lock ? local : shared.courseId;
  const courses = openCourses(location, now);
  const selected = courses.find((c) => c.id === pickedId) ?? nextCourse(location, now);

  const [view, setView] = useState<View | null>(null);
  const targetId = selected?.id ?? null;
  const shown: View = view && view.for === targetId ? view : { ...monthOf(selected, now), for: targetId };

  /** Select a course; `keepMonth` stops the grid re-centring on its arrival month. */
  const pick = (course: Course, keepMonth = false) => {
    if (lock) setLocal(course.id);
    else setCourse(location, course.id);
    if (keepMonth) setView({ y: shown.y, m: shown.m, for: course.id });
  };

  const step = (delta: number) => {
    const d = new Date(shown.y, shown.m + delta, 1, 12);
    setView({ y: d.getFullYear(), m: d.getMonth(), for: targetId });
  };

  const todayIso = now ? isoOf(now) : null;
  const firstMonth = now ? now.getFullYear() * 12 + now.getMonth() : 2026 * 12 + 10;
  const lastCourse = courses[courses.length - 1];
  const lastMonth = lastCourse ? day(lastCourse.end).getFullYear() * 12 + day(lastCourse.end).getMonth() : firstMonth;
  const shownIndex = shown.y * 12 + shown.m;

  const cells = monthCells(shown.y, shown.m);
  const single = location !== "all";

  return (
    <div className="lcs-cal">
      <div>
        <div className="lcs-cal__bar">
          {!lock && (
            <Dropdown
              className="lcs-cal__select"
              label="Location"
              value={location}
              options={locationOptions(now, "All six locations")}
              panelWidth={380}
              onChange={(v) => setLocation(v as LocationChoice)}
            />
          )}
          <div className="lcs-cal__month">
            <button type="button" className="lcs-icon" onClick={() => step(-1)} disabled={shownIndex <= firstMonth} aria-label="Previous month">
              <Icon name="chevronLeft" />
            </button>
            <span className="lcs-cal__month-label" aria-live="polite">
              {monthLabel(shown.y, shown.m)}
            </span>
            <button type="button" className="lcs-icon" onClick={() => step(1)} disabled={shownIndex >= lastMonth} aria-label="Next month">
              <Icon name="chevronRight" />
            </button>
          </div>
        </div>

        <div className="lcs-cal__grid" role="grid" aria-label={`Moon calendar, ${monthLabel(shown.y, shown.m)}`}>
          {DOW.map((d) => (
            <span key={d} className="lcs-cal__dow" role="columnheader">
              {d}
            </span>
          ))}
          {cells.map((date, i) => {
            if (!date) return <span key={`pad-${i}`} aria-hidden />;
            const iso = isoOf(date);
            const here = courses.filter((c) => covers(c, iso));
            const band = single ? here[0] : here.find((c) => c.id === selected?.id);
            const isSel = band !== undefined && band.id === selected?.id;
            const edge = band ? [band.start === iso ? "start" : "", band.end === iso ? "end" : "", date.getDay() === 1 ? "start" : "", date.getDay() === 0 ? "end" : ""].join(" ") : undefined;
            const major = majorPhaseOn(date);
            const phase = nightPhase(date);
            const tag = isSel && band?.start === iso ? "Arrive" : isSel && band?.end === iso ? "Graduate" : major ? `${major} moon` : null;
            const label = `${shortDate(date)}, ${phaseNameOn(date)}${here.length ? `, ${here.map((c) => c.location.name).join(", ")} training` : ""}`;
            const style = band ? ({ "--accent": band.location.accent } as React.CSSProperties) : undefined;
            const content = (
              <>
                {band && <span className="lcs-cal__band" />}
                <span className="lcs-cal__num">
                  {date.getDate()}
                  {todayIso === iso && <span className="lcs-cal__today" title="Today" />}
                </span>
                <MoonGlyph phase={phase} size="46%" light={MOON_LIGHT} dark={MOON_DARK} className="lcs-cal__glyph" />
                {tag ? (
                  <span className={`lcs-cal__tag ${tag.endsWith("moon") ? "" : "lcs-cal__pin"}`} style={tag.endsWith("moon") ? { color: "#fff6dd" } : undefined}>
                    {tag}
                  </span>
                ) : (
                  <span className="lcs-cal__dots" aria-hidden>
                    {!single && here.slice(0, 4).map((c) => <span key={c.id} style={{ background: c.location.accent }} />)}
                  </span>
                )}
              </>
            );
            return here.length ? (
              <button
                key={iso}
                type="button"
                role="gridcell"
                className="lcs-cal__cell"
                data-course
                data-edge={edge}
                data-selected={isSel}
                data-full={major === "Full"}
                style={style}
                aria-label={label}
                onClick={() => {
                  const at = here.findIndex((c) => c.id === selected?.id);
                  pick(here[at >= 0 ? (at + 1) % here.length : 0], true);
                }}
              >
                {content}
              </button>
            ) : (
              <div key={iso} role="gridcell" className="lcs-cal__cell" data-full={major === "Full"} aria-label={label}>
                {content}
              </div>
            );
          })}
        </div>

        {!single && (
          <div className="lcs-cal__legend">
            {SHAMBALA_LOCATIONS.map((l) => (
              <button key={l.slug} type="button" onClick={() => setLocation(l.slug)}>
                <i style={{ background: l.accent }} /> {l.name}
              </button>
            ))}
          </div>
        )}
      </div>

      <CoursePanel course={selected} courses={courses} single={single} now={now} onPick={pick} />
    </div>
  );
}

interface PanelProps {
  course: Course | undefined;
  courses: Course[];
  single: boolean;
  now: Date | null;
  onPick: (c: Course) => void;
}

function CoursePanel({ course, courses, single, now, onPick }: PanelProps) {
  if (!course) {
    return (
      <div className="lcs-cal__panel">
        <p className="lcs-t4">New dates are coming soon.</p>
        <p className="text-[15px] text-[var(--c7)]">Ask our team about the next intake and we will hold a place for you.</p>
      </div>
    );
  }
  const loc = course.location;
  const start = day(course.start);
  const length = daysBetween(start, day(course.end)) + 1;
  const status = now ? statusOf(course, now) : "upcoming";
  const inDays = now ? daysBetween(new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12), start) : null;
  const offer = offerLabel(course, now);
  const events = moonEvents(course);

  return (
    <aside className="lcs-cal__panel" aria-live="polite">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="lcs-t5 text-[var(--c7)]">{single ? "Next 200h training" : "Next training"} · {loc.venue}</p>
          <p className="lcs-t4 mt-1">{loc.place}</p>
        </div>
        <MoonGlyph phase={nightPhase(start)} size={54} light={MOON_LIGHT} dark={MOON_DARK} title={`Arrival night: ${phaseNameOn(start)}`} />
      </div>

      <p className="lcs-cal__range">{rangeLabel(course)}</p>

      <div className="flex flex-wrap gap-2">
        {status === "running" ? (
          <span className="lcs-chip lcs-chip--dark">In progress now</span>
        ) : (
          inDays !== null && <span className="lcs-chip lcs-chip--dark">Starts in {inDays} {inDays === 1 ? "day" : "days"}</span>
        )}
        {course.season && <span className="lcs-chip lcs-chip--dark">{course.season}</span>}
        {offer && <span className="lcs-chip lcs-chip--accent">{offer}</span>}
      </div>

      <p className="text-[15px] text-[var(--c7)]">
        {length} days · {length - 1} nights · RYT200 Hatha &amp; Vinyasa · from{" "}
        <strong className="text-white">{formatMoney(fromPrice(loc), loc.currency)}</strong>
      </p>

      <div>
        <p className="lcs-t5 mb-2 text-[var(--c7)]">The moon over your {length} days</p>
        <div className="lcs-cal__strip">
          {Array.from({ length: Math.min(length, 18) }, (_, i) => {
            const d = addDays(start, i);
            const major = majorPhaseOn(d);
            return (
              <span key={i} title={`Day ${i + 1} · ${shortDate(d)} · ${phaseNameOn(d)}`}>
                <MoonGlyph phase={nightPhase(d)} size="100%" light={major ? "#fff6dd" : MOON_LIGHT} dark={MOON_DARK} />
                {i + 1}
              </span>
            );
          })}
        </div>
      </div>

      {events.length > 0 && (
        <ul className="lcs-cal__events">
          {events.map((e) => (
            <li key={e.name}>
              <MoonGlyph phase={nightPhase(e.date)} size={20} light={MOON_LIGHT} dark={MOON_DARK} />
              <span className="flex-1">{e.name}</span>
              <span className="text-[var(--c7)]">
                {shortDate(e.date)} · day {e.dayOfCourse}
              </span>
            </li>
          ))}
        </ul>
      )}

      <div className="flex flex-wrap gap-3">
        <Link href={`${BASE}/locations/${loc.slug}?date=${course.start}#book`} className="lcs-btn lcs-btn--light">
          <span className="lcs-btn__label">
            <span className="lcs-btn__text">Request to book</span>
          </span>
          <span className="lcs-btn__icon">
            <Icon name="arrow" />
          </span>
        </Link>
        <Link href={`${BASE}/locations/${loc.slug}`} className="lcs-link self-center text-[15px]">
          Venue details
        </Link>
      </div>

      {single ? (
        <div>
          <p className="lcs-t5 mb-3 text-[var(--c7)]">All open dates</p>
          <div className="lcs-cal__dates">
            {courses.map((c) => (
              <button key={c.id} type="button" className="lcs-cal__date" aria-pressed={c.id === course.id} onClick={() => onPick(c)}>
                {rangeLabel(c)}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div>
          <p className="lcs-t5 mb-1 text-[var(--c7)]">Coming up next</p>
          <ul className="lcs-cal__next">
            {courses
              .filter((c) => c.id !== course.id && (!now || statusOf(c, now) === "upcoming"))
              .slice(0, 5)
              .map((c) => (
                <li key={c.id}>
                  <button type="button" onClick={() => onPick(c)}>
                    <i className="inline-block size-2.5 rounded-full" style={{ background: c.location.accent }} />
                    <span className="text-[14.5px]">{c.location.place}</span>
                    <span className="text-[13.5px] text-[var(--c7)]">{rangeLabel(c)}</span>
                  </button>
                </li>
              ))}
          </ul>
        </div>
      )}
    </aside>
  );
}
