"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { MoonGlyph } from "@/components/layouts/moonday/moon";
import { moonIllumination } from "@/lib/layouts/moon";
import { BASE, HERO_LINES } from "@/lib/layouts/shambala";
import { day, nextCourse, nightPhase, offerLabel, openCourses, phaseNameOn, rangeLabel } from "@/lib/layouts/shambala-dates";
import { formatMoney, fromPrice, locationBySlug } from "@/lib/layouts/shambala-locations";
import { Dropdown } from "./dropdown";
import { Icon } from "./icons";
import { courseOptions, locationOptions, roomOptions } from "./options";
import { setCourse, setLocation, useNow, useSelection } from "./store";
import type { LocationChoice } from "./store";

/** Location / training / room finder in the first screen; it drives the moon calendar. */
export function HeroFinder() {
  const router = useRouter();
  const now = useNow();
  const { location, courseId } = useSelection();
  const [room, setRoom] = useState("");
  const loc = location === "all" ? undefined : locationBySlug(location);
  const courses = openCourses(location, now);
  const selected = courses.find((c) => c.id === courseId);
  const roomLoc = selected?.location ?? loc;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loc && !selected) {
      document.getElementById("calendar")?.scrollIntoView({ behavior: "smooth" });
      return;
    }
    const target = selected?.location ?? loc;
    if (!target) return;
    const params = new URLSearchParams();
    if (selected) params.set("date", selected.start);
    if (room) params.set("package", room);
    router.push(`${BASE}/locations/${target.slug}?${params.toString()}#book`);
  };

  return (
    <form className="lcs-op__search" onSubmit={submit} aria-label="Find your training">
      <Dropdown
        className="lcs-field"
        label="Location"
        value={location}
        options={locationOptions(now, "Any of the six")}
        panelWidth={360}
        onChange={(v) => {
          setRoom("");
          setLocation(v as LocationChoice);
        }}
      />
      <Dropdown
        className="lcs-field"
        label="Training"
        value={selected?.id ?? ""}
        options={courseOptions(courses.slice(0, location === "all" ? 12 : 20), now, { showPlace: location === "all", byId: true, firstLabel: "Next available" })}
        panelWidth={340}
        onChange={(v) => setCourse(location, v || null)}
      />
      <Dropdown
        className="lcs-field"
        label="Room"
        value={room}
        placeholder={roomLoc ? "Any room" : "Pick a place"}
        disabled={!roomLoc}
        options={roomLoc ? roomOptions(roomLoc, selected, "Any room") : []}
        panelWidth={380}
        align="end"
        onChange={setRoom}
      />
      <button type="submit" className="lcs-icon" aria-label="Show my training">
        <Icon name="search" />
      </button>
    </form>
  );
}

/** The white "next training" card in the first screen; follows the finder's location. */
export function HeroNextCard() {
  const now = useNow();
  const { location, courseId } = useSelection();
  const open = openCourses(location, now);
  const course = open.find((c) => c.id === courseId) ?? nextCourse(location, now);
  if (!course) return null;
  const loc = course.location;
  const offer = offerLabel(course, now);
  return (
    <div className="lcs-op__card-r lcs-glass">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="lcs-t5 lcs-muted">Next training{offer ? ` · ${offer}` : ""}</p>
          <p className="lcs-t4 mt-1">{rangeLabel(course)}</p>
        </div>
        <Link href={`${BASE}/locations/${loc.slug}?date=${course.start}#book`} className="lcs-icon" aria-label={`Request to book ${loc.place}, ${rangeLabel(course)}`}>
          <Icon name="arrow" />
        </Link>
      </div>
      <p className="lcs-badge">
        <Icon name="pin" /> {loc.venue}, {loc.place}
      </p>
      <p className="lcs-op__hide-sm text-[14px] leading-[1.55]">
        Arrive under a {phaseNameOn(day(course.start)).toLowerCase()}. Eighteen days of Hatha and Vinyasa, three plant-based meals a day, and an RYT200 certificate at the end.
      </p>
      <div className="lcs-op__specs">
        <span className="lcs-badge">
          <Icon name="calendar" /> 18 days
        </span>
        <span className="lcs-badge">
          <Icon name="award" /> RYT200
        </span>
        <span className="lcs-badge">
          <Icon name="bed" /> from {formatMoney(fromPrice(loc), loc.currency)}
        </span>
        <span className="lcs-badge">
          <Icon name="leaf" /> Vegan meals
        </span>
      </div>
    </div>
  );
}

/** Next-training card for one location's hero. */
export function LocationNextCard({ slug }: { slug: LocationChoice }) {
  const now = useNow();
  const course = nextCourse(slug, now);
  if (!course) return null;
  const loc = course.location;
  const offer = offerLabel(course, now);
  return (
    <div className="lcs-op__card-r lcs-glass">
      <p className="lcs-t5 lcs-muted">Next 200h training{course.season ? ` · ${course.season}` : ""}</p>
      <p className="lcs-t4">{rangeLabel(course)}</p>
      <div className="flex flex-wrap gap-2">
        {offer && <span className="lcs-chip lcs-chip--accent">{offer}</span>}
        <span className="lcs-chip">Arrive under a {phaseNameOn(day(course.start)).toLowerCase()}</span>
      </div>
      <div className="lcs-op__specs">
        <span className="lcs-badge">
          <Icon name="calendar" /> 18 days
        </span>
        <span className="lcs-badge">
          <Icon name="bed" /> from {formatMoney(fromPrice(loc), loc.currency)}
        </span>
      </div>
      <div className="flex flex-wrap items-center gap-4 pt-1">
        <Link href={`?date=${course.start}#book`} className="lcs-btn">
          <span className="lcs-btn__label">
            <span className="lcs-btn__text">Book now</span>
          </span>
          <span className="lcs-btn__icon">
            <Icon name="arrow" />
          </span>
        </Link>
        <Link href={`${BASE}/contact?location=${encodeURIComponent(loc.place)}`} className="lcs-link text-[15px]">
          Request info
        </Link>
      </div>
    </div>
  );
}

/** Tonight's moon in the round seal. */
export function TonightSeal() {
  const now = useNow();
  const phase = now ? nightPhase(now) : 0.5;
  const lit = Math.round(moonIllumination(phase) * 100);
  return (
    <div className="lcs-op__seal" title={now ? `Tonight: ${phaseNameOn(now)}, ${lit}% lit` : "Tonight's moon"}>
      <MoonGlyph phase={phase} size={52} light="#f5f4f0" dark="#2e3b22" title={now ? `Tonight: ${phaseNameOn(now)}` : undefined} />
    </div>
  );
}

/** The six lines of the original home slider, one at a time. */
export function LeadRotator() {
  // Line 0 repeats the headline, so start on the second line.
  const [i, setI] = useState(1);
  const [shown, setShown] = useState(true);
  useEffect(() => {
    const id = window.setInterval(() => {
      setShown(false);
      window.setTimeout(() => {
        setI((n) => (n + 1) % HERO_LINES.length);
        setShown(true);
      }, 600);
    }, 5200);
    return () => window.clearInterval(id);
  }, []);
  return (
    <p className="lcs-op__lead">
      <span className="lcs-op__lead-line" style={{ opacity: shown ? 1 : 0 }} aria-live="polite">
        {HERO_LINES[i]}.
      </span>
    </p>
  );
}
