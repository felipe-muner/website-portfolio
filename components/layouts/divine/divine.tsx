"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ALSO, FREE, GOOD_TO_KNOW, HOTEL, IN_EVERY_ROOM, islandMinutes, MENU, REALMS, ROOMS, type Room } from "@/lib/layouts/divine";
import { Split, type Vars } from "../trades/split";
import { scrollToScene, useTradeMotion } from "../trades/use-trade-motion";
import { Island } from "./island";
import { HOLE, MosaicRings, type RingState } from "./mosaic-rings";
import { useNow } from "./use-now";

const LOGO = ["#f69520", "#14110f", "#e01b22"] as const;
const BAR = 76;
const STRIP = 96;
const FLOOR = Array.from({ length: ROOMS[0].m2 }, (_, i) => i);
/** When each act takes over from the one before, as [start, end] of the pinned scroll. */
const TURNS = [[-1, 0], [0.27, 0.42], [0.62, 0.77]] as const;

const baht = (n: number) => `${n.toLocaleString("en-US")} ฿`;
const smooth = (p: number, [from, to]: readonly [number, number]) => {
  const t = Math.min(1, Math.max(0, (p - from) / (to - from)));
  return t * t * (3 - 2 * t);
};
const rings = (colors: RingState["colors"]): RingState => ({ x: 0.5, y: 0.5, r: 0, slot: 0, colors });
const reach = (s: RingState, w: number, h: number) => Math.hypot(Math.max(s.x, 1 - s.x) * w, Math.max(s.y, 1 - s.y) * h);
const isLive = (el: Element) => el.closest("[data-live]") !== null;

export function Divine() {
  const [roomId, setRoomId] = useState(ROOMS[0].id);
  const [act, setAct] = useState(0);
  const [arrive, setArrive] = useState("");
  const [nights, setNights] = useState(3);
  const [guests, setGuests] = useState(2);
  const heroAt = useRef(0);
  const actsAt = useRef(0);

  useTradeMotion(".divine", (scene, p) => {
    if (scene === "hero") heroAt.current = p;
    if (scene === "acts") {
      actsAt.current = p;
      setAct(p > 0.7 ? 2 : p > 0.35 ? 1 : 0);
    }
  });

  const room = ROOMS.find((r) => r.id === roomId) ?? ROOMS[0];
  const stay = { arrive, setArrive, nights, setNights, guests, setGuests };

  return (
    <>
      <header className="bar">
        <a className="logo" href="#top"><LogoMark /><span>Divine Comedie</span></a>
        <nav aria-label="Main"><a href="#acts">The hotel</a><a href="#rooms">Rooms</a><a href="#odt">Restaurant</a><a href="#island">The island</a></nav>
        <a className="btn" href="#book">Book a stay</a>
      </header>
      <Hero at={heroAt} stay={stay} />
      <Welcome />
      <Acts at={actsAt} act={act} />
      <Rooms room={room} onRoom={setRoomId} nights={nights} />
      <Restaurant />
      <Included />
      <Island />
      <Book room={room} onRoom={setRoomId} stay={stay} />
      <Foot />
    </>
  );
}

interface Stay { arrive: string; setArrive: (v: string) => void; nights: number; setNights: (v: number) => void; guests: number; setGuests: (v: number) => void }

function LogoMark() {
  return (
    <svg viewBox="0 0 48 48" width="40" height="40" aria-hidden="true">
      <circle cx="24" cy="24" r="20.5" stroke="#f69520" strokeWidth="5" /><circle cx="24" cy="24" r="14.5" stroke="#14110f" strokeWidth="2.4" /><circle cx="24" cy="24" r="9" stroke="#e01b22" strokeWidth="4" />
    </svg>
  );
}

function Stepper({ label, value, min, max, onChange }: { label: string; value: number; min: number; max: number; onChange: (v: number) => void }) {
  return (
    <div className="field" role="group" aria-label={label}>
      <span>{label}</span>
      <div className="stepper">
        <button type="button" aria-label={`Fewer ${label.toLowerCase()}`} disabled={value <= min} onClick={() => onChange(value - 1)}>−</button>
        <output>{value}</output>
        <button type="button" aria-label={`More ${label.toLowerCase()}`} disabled={value >= max} onClick={() => onChange(value + 1)}>+</button>
      </div>
    </div>
  );
}

function StayFields({ stay }: { stay: Stay }) {
  return (
    <>
      <label className="field"><span>Check-in</span><input type="date" value={stay.arrive} onChange={(e) => stay.setArrive(e.target.value)} /></label>
      <Stepper label="Nights" value={stay.nights} min={1} max={30} onChange={stay.setNights} />
      <Stepper label="Guests" value={stay.guests} min={1} max={8} onChange={stay.setGuests} />
    </>
  );
}

function Hero({ at, stay }: { at: React.RefObject<number>; stay: Stay }) {
  const state = useRef(rings(LOGO));
  const stage = useRef<HTMLDivElement>(null);
  const name = useRef<HTMLHeadingElement>(null);
  const measured = useRef({ key: "", slot: 0 });

  const place = (s: RingState, w: number, h: number, seconds: number) => {
    const el = stage.current;
    if (!el || !name.current) return;
    const wide = w > 900;
    const top = BAR + (wide ? 0 : 8);
    const room = wide ? h - top - STRIP : h * 0.5;
    const r = Math.min(wide ? w * 0.275 : w * 0.46, room / 2 - 10);
    s.x = wide ? Math.max(0.27, (r + 40) / w) : 0.5;
    s.y = (top + room / 2) / h;
    const key = `${w}x${h}`;
    if (measured.current.key !== key) {
      el.style.setProperty("--name-x", `${(s.x * w + r * 0.635).toFixed(1)}px`);
      el.style.setProperty("--name-y", `${(s.y * h).toFixed(1)}px`);
      el.style.setProperty("--under", `${(s.y * h + r).toFixed(1)}px`);
      measured.current = { key, slot: name.current.offsetHeight };
    }
    const p = Math.min(1, at.current / 0.72);
    const full = reach(s, w, h) / HOLE;
    s.slot = wide ? measured.current.slot * Math.max(0, 1 - p * 3) : 0;
    const grown = p * p * p;
    s.r = r + (full * 1.04 - r) * grown;
    // The photo starts small enough to show the whole pool through the hole, and grows with it.
    const hole = r * HOLE;
    const small = Math.max((hole * 2.5) / h, (hole * 2.2) / w);
    const [fx, fy] = wide ? [0.66, 0.54] : [0.5, 0.56];
    // It is full size by the time the hole touches the nearest side of the screen, so no edge ever shows.
    const nearest = Math.min(s.x, 1 - s.x) * w;
    const k = Math.min(1, (s.r * HOLE - hole) / Math.max(1, Math.min(nearest, s.y * h, (1 - s.y) * h) - hole));
    const zoom = small + (1 - small) * k;
    const x = (s.x - fx * small) * w * (1 - k);
    const y = (s.y - fy * small) * h * (1 - k);
    el.style.setProperty("--view", `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) scale(${zoom.toFixed(4)})`);
    const open = 1 - Math.pow(1 - Math.min(1, Math.max(0, seconds - 0.5) / 1.5), 4);
    el.style.setProperty("--hole", `${(s.r * HOLE * open).toFixed(1)}px`);
    el.style.setProperty("--cx", `${(s.x * w).toFixed(1)}px`);
    el.style.setProperty("--cy", `${(s.y * h).toFixed(1)}px`);
  };

  return (
    <section className="hero" id="top" data-scene="hero">
      <div className="stage" ref={stage}>
        <div className="hole"><Image src="/img/divine/pool.webp" alt="The infinity pool and lawn of Le Divine Comedie, with the sea behind" fill priority sizes="100vw" /></div>
        <MosaicRings state={state} onFrame={place} build />
        <h1 ref={name} className="name" aria-label="Le Divine Comedie"><span aria-hidden="true"><i>Divine</i></span><span aria-hidden="true"><i>Comedie</i></span></h1>
        <div className="lead">
          <p>A handmade boutique hotel on Baan Tai beach, Koh Phangan. Fifteen rooms, and no two alike.</p>
        </div>
        <p className="through"><Split>The beach starts where the pool ends.</Split></p>
        <form className="strip" onSubmit={(e) => { e.preventDefault(); document.getElementById("book")?.scrollIntoView(); }}>
          <StayFields stay={stay} />
          <button className="btn" type="submit">Plan this stay</button>
        </form>
      </div>
    </section>
  );
}

function Pill({ src, i }: { src: string; i: number }) {
  return <span className="pill" style={{ "--i": i } as Vars}><Image src={src} alt="" fill sizes="240px" /></span>;
}

function Welcome() {
  return (
    <section className="welcome" data-motion="title">
      <h2>
        <Split>Fifteen rooms</Split> <Pill src="/img/divine/bungalow-3.webp" i={2} /> <Split>shaped by hand,</Split> <Split>covered in mosaic</Split> <Pill src="/img/divine/bungalow-4.webp" i={5} /> <Split>and painted like nobody was watching.</Split>
      </h2>
      <p>Polished concrete, curved walls, floating beds. Every room has its own colours and its own character, and they all share the same pool, bar and beach.</p>
    </section>
  );
}

function Acts({ at, act }: { at: React.RefObject<number>; act: number }) {
  return (
    <section className="acts" id="acts" data-scene="acts" aria-label="A day at the hotel in three acts">
      <div className="stage">
        {REALMS.map((realm, i) => <Act key={realm.id} index={i} at={at} on={act === i} />)}
        <div className="acts-nav">
          {REALMS.map((realm, i) => (
            <button key={realm.id} type="button" aria-current={act === i} onClick={() => scrollToScene("acts", [0.1, 0.52, 0.95][i])}>{realm.name}</button>
          ))}
        </div>
      </div>
    </section>
  );
}

function Act({ index, at, on }: { index: number; at: React.RefObject<number>; on: boolean }) {
  const realm = REALMS[index];
  const state = useRef(rings(realm.tiles));
  const layer = useRef<HTMLElement>(null);

  const place = (s: RingState, w: number, h: number) => {
    const el = layer.current;
    if (!el) return;
    const pinned = isLive(el);
    const wide = w > 900;
    const r = wide ? Math.min(w * 0.27, h * 0.43) : Math.min(w * 0.44, h * 0.235);
    s.x = wide ? 0.7 : 0.5;
    s.y = wide ? 0.5 : (r + 26) / h;
    const far = reach(s, w, h) * 1.02;
    const grown = pinned ? smooth(at.current, TURNS[index]) : 1;
    const covered = pinned && index < 2 && smooth(at.current, TURNS[index + 1]) === 1;
    const edge = covered ? 0 : grown * far;
    s.r = Math.min(r, edge);
    el.style.clipPath = grown === 1 && !covered ? "none" : `circle(${edge.toFixed(1)}px at ${(s.x * w).toFixed(1)}px ${(s.y * h).toFixed(1)}px)`;
    el.style.setProperty("--hole", `${(s.r * HOLE).toFixed(1)}px`);
    el.style.setProperty("--cx", `${(s.x * w).toFixed(1)}px`);
    el.style.setProperty("--cy", `${(s.y * h).toFixed(1)}px`);
    el.style.setProperty("--r", `${r.toFixed(1)}px`);
  };

  return (
    <article className="act" ref={layer} data-on={on || undefined} style={{ "--ground": realm.ground, zIndex: index } as Vars}>
      <div className="act-photo"><Image src={realm.photo} alt={realm.alt} fill sizes="(max-width: 900px) 90vw, 50vw" /></div>
      <MosaicRings state={state} onFrame={place} />
      <div className="act-text">
        <p className="when">{realm.when}</p>
        <h2 aria-label={realm.name}>{[...realm.name].map((c, i) => <span key={i} aria-hidden="true" style={{ "--i": i } as Vars}>{c}</span>)}</h2>
        <p className="what">{realm.text}</p>
        <ul>{realm.list.map((line) => <li key={line}>{line}</li>)}</ul>
      </div>
    </article>
  );
}

function Rooms({ room, onRoom, nights }: { room: Room; onRoom: (id: string) => void; nights: number }) {
  const [shot, setShot] = useState(0);
  const photo = room.photos[shot];
  return (
    <section className="rooms" id="rooms" style={{ "--ground": room.ground, "--tile": room.tile } as Vars}>
      <h2 data-motion="title"><Split>Pick your colour.</Split></h2>
      <div className="room-tabs" role="group" aria-label="Rooms">
        {ROOMS.map((r) => (
          <button key={r.id} type="button" aria-pressed={r.id === room.id} onClick={() => { onRoom(r.id); setShot(0); }}>
            <b>{r.name}</b><span>{baht(r.price)}</span>
          </button>
        ))}
      </div>
      <div className="room">
        <div className="room-photos">
          <div className="room-photo"><Image key={photo.src} src={photo.src} alt={photo.alt} fill sizes="(max-width: 900px) 100vw, 58vw" /></div>
          <div className="thumbs">
            {room.photos.map((p, i) => (
              <button key={p.src} type="button" aria-pressed={i === shot} aria-label={`Photo ${i + 1}: ${p.alt}`} onClick={() => setShot(i)}><Image src={p.src} alt="" fill sizes="140px" /></button>
            ))}
          </div>
        </div>
        <div className="room-info">
          <p className="room-text">{room.text}</p>
          <div className="floor" role="img" aria-label={`Floor drawn to scale: ${room.m2} square metres`}>
            {FLOOR.map((i) => <i key={i} data-laid={i < room.m2 || undefined} style={{ "--i": i } as Vars} />)}
          </div>
          <p className="scale"><b>{room.m2} m²</b> One tile is one square metre.</p>
          <dl>
            <div><dt>Bed</dt><dd>{room.bed}</dd></div>
            <div><dt>Sleeps</dt><dd>{room.sleeps === 3 ? "2, plus 1 on the sofa bed" : room.sleeps}</dd></div>
            <div><dt>Outside</dt><dd>{room.extra}</dd></div>
            <div><dt>{nights} {nights === 1 ? "night" : "nights"}</dt><dd>from {baht(room.price * nights)}</dd></div>
          </dl>
          <a className="btn" href="#book">Ask for the {room.name}</a>
        </div>
      </div>
      <p className="every">In every room: {IN_EVERY_ROOM.join(", ")}.</p>
    </section>
  );
}

function Restaurant() {
  const [courseId, setCourseId] = useState(MENU[0].id);
  const course = MENU.find((c) => c.id === courseId) ?? MENU[0];
  const now = useNow();
  const minutes = now === null ? null : islandMinutes(now);
  const open = minutes !== null && minutes >= 450 && minutes < 1380;
  return (
    <section className="odt" id="odt" style={{ "--ink": course.ink } as Vars}>
      <div className="odt-top">
        <h2 data-motion="title"><Split>The Oddity, ODT to its friends.</Split></h2>
        <p>
          Restaurant and pool bar, 7:30 to 23:00, for guests and everyone else.
          {minutes !== null && <strong data-open={open || undefined}> {open ? "Open right now." : "Closed right now, breakfast is at 7:30."}</strong>}
        </p>
      </div>
      <div className="courses" role="group" aria-label="Menu">
        {MENU.map((c) => <button key={c.id} type="button" aria-pressed={c.id === course.id} onClick={() => setCourseId(c.id)}>{c.name}</button>)}
      </div>
      <div className="table">
        <div className="plate" data-motion="roll">
          <span className="rim" aria-hidden="true" />
          <Image key={course.plate} src={course.plate} alt={course.alt} width={760} height={760} />
        </div>
        <div className="dishes" key={course.id}>
          <p>{course.note}</p>
          <ul>
            {course.dishes.map(([dish, price, what], i) => (
              <li key={dish} style={{ "--i": i } as Vars}><h3>{dish}</h3><b>{baht(price)}</b><p>{what}</p></li>
            ))}
          </ul>
          <a className="btn" href={`mailto:${HOTEL.email}?subject=${encodeURIComponent("A table at ODT")}&body=${encodeURIComponent("Hello,\n\nI'd like to book a table at ODT.\n\nDay and time: \nPeople: \nName: ")}`}>Reserve a table</a>
        </div>
      </div>
    </section>
  );
}

function Included() {
  return (
    <section className="included">
      <div className="inc-photo" data-motion="open"><Image src="/img/divine/bar.webp" alt="The bar at night, with gold columns and mosaic counters beside the lit pool" fill sizes="(max-width: 900px) 100vw, 50vw" /></div>
      <div className="inc-text">
        <h2 data-motion="title"><Split>Already in the price.</Split></h2>
        <ul className="free" data-motion="tiles">{FREE.map((x, i) => <li key={x} style={{ "--i": i } as Vars}>{x}</li>)}</ul>
        <p>Also here: {ALSO.join(", ").toLowerCase()}.</p>
      </div>
      <div className="scores">
        <p><b>8.1</b> <span>Booking.com, 623 reviews</span></p>
        <p><b>8.4</b> <span>Trip.com, 9 reviews</span></p>
        <blockquote>“Super clean and the staff were great!”<cite>Guest review on Trip.com</cite></blockquote>
      </div>
    </section>
  );
}

function Book({ room, onRoom, stay }: { room: Room; onRoom: (id: string) => void; stay: Stay }) {
  const [name, setName] = useState("");
  const [note, setNote] = useState("");
  const [ferry, setFerry] = useState(false);
  const day = stay.arrive ? new Date(`${stay.arrive}T12:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }) : null;
  const message = [
    "Hello Divine Comedie,",
    `${name.trim() ? `This is ${name.trim()}. ` : ""}I'd like a ${room.name} room for ${stay.guests} ${stay.guests === 1 ? "guest" : "guests"}, ${stay.nights} ${stay.nights === 1 ? "night" : "nights"}${day ? ` from ${day}` : ""}.`,
    ferry && "Please arrange a pickup from the pier.",
    note.trim(),
    "Is it free, and what is the best price if I book with you directly?",
  ].filter(Boolean).join("\n\n");
  return (
    <section className="book" id="book">
      <div className="book-in">
        <h2 data-motion="title"><Split>Come and stay.</Split></h2>
        <form onSubmit={(e) => { e.preventDefault(); window.location.href = `mailto:${HOTEL.email}?subject=${encodeURIComponent(`${room.name}, ${stay.nights} nights${day ? `, ${day}` : ""}`)}&body=${encodeURIComponent(message)}`; }}>
          <div className="book-rooms" role="group" aria-label="Room">
            {ROOMS.map((r) => <button key={r.id} type="button" aria-pressed={r.id === room.id} style={{ "--ground": r.ground } as Vars} onClick={() => onRoom(r.id)}>{r.name}</button>)}
          </div>
          <div className="book-row"><StayFields stay={stay} /></div>
          <div className="book-row two">
            <label className="field"><span>Your name</span><input type="text" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} /></label>
            <label className="field"><span>Anything else?</span><input type="text" value={note} onChange={(e) => setNote(e.target.value)} /></label>
          </div>
          <label className="check"><input type="checkbox" checked={ferry} onChange={(e) => setFerry(e.target.checked)} /> I need a pickup from the pier</label>
          <div className="letter" aria-live="polite">{message}</div>
          {stay.guests > room.sleeps && <p className="warn">A {room.name} sleeps {room.sleeps}. Ask the hotel about a second room.</p>}
          <div className="actions">
            <button className="btn" type="submit">Email the hotel</button>
            <a className="btn line" href={HOTEL.booking} target="_blank" rel="noopener noreferrer">Book online now</a>
          </div>
        </form>
        <div className="know">
          {GOOD_TO_KNOW.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
        </div>
      </div>
    </section>
  );
}

function Foot() {
  const state = useRef(rings(["#f69520", "#1a0a08", "#ffc81e"]));
  const place = (s: RingState, w: number, h: number) => { s.x = w > 900 ? 0.8 : 0.5; s.y = 1; s.r = Math.min(w * (w > 900 ? 0.3 : 0.62), h * 0.92); };
  return (
    <footer className="foot">
      <MosaicRings state={state} onFrame={place} />
      <div className="foot-in">
        <p className="foot-name">Divine<br />Comedie</p>
        <address>
          <a href={HOTEL.map} target="_blank" rel="noopener noreferrer">{HOTEL.address}</a>
          <a href={HOTEL.tel}>{HOTEL.phone}</a>
          <a href={`mailto:${HOTEL.email}`}>{HOTEL.email}</a>
          <span><a href={HOTEL.instagram} target="_blank" rel="noopener noreferrer">Instagram</a> <a href={HOTEL.facebook} target="_blank" rel="noopener noreferrer">Facebook</a></span>
        </address>
        <p className="concept">Design concept by Felipe Muner. This is not the hotel’s official website. Photos and menu belong to Le Divine Comedie; prices are from their current site and may have changed.</p>
      </div>
    </footer>
  );
}
