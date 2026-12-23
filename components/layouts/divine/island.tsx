"use client";

import { nextFullMoon, PLACES } from "@/lib/layouts/divine";
import { Split } from "../trades/split";
import { useNow } from "./use-now";

const DAY = 86_400_000;
const MONTH = 29.530588861;
/** Pixels per kilometre on the drawing. */
const KM = 27;

/** The moon as it looks today: the lit half, plus or minus the terminator. */
function moonPath(phase: number, r: number): string {
  const waxing = phase < 0.5;
  const width = Math.abs(Math.cos(phase * Math.PI * 2)) * r;
  const crescent = phase < 0.25 || phase > 0.75;
  return `M0 ${-r}A${r} ${r} 0 0 ${waxing ? 1 : 0} 0 ${r}A${width.toFixed(2)} ${r} 0 0 ${waxing === crescent ? 0 : 1} 0 ${-r}Z`;
}

export function Island() {
  const now = useNow();
  const full = now === null ? null : nextFullMoon(now);
  const days = now === null || full === null ? null : (full - now) / DAY;
  const phase = days === null ? 0.5 : (1.5 - days / MONTH) % 1;
  const date = full === null ? null : new Date(full).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", timeZone: "Asia/Bangkok" });
  const left = days === null ? null : days < 1 ? "less than a day away" : `${Math.round(days)} ${Math.round(days) === 1 ? "day" : "days"} away`;
  return (
    <section className="island" id="island">
      <div className="isl-map" data-motion="map">
        <svg viewBox="-250 -215 500 430" role="img" aria-label="The hotel in the middle, Thong Sala 7 minutes west, Haad Rin 12 minutes south-east">
          {PLACES.map((p) => <circle key={p.name} className="orbit" r={p.km * KM} pathLength={1} />)}
          {PLACES.map((p) => {
            const a = (p.angle * Math.PI) / 180;
            const x = Math.cos(a) * p.km * KM;
            const y = Math.sin(a) * p.km * KM;
            return (
              <g key={p.name}>
                <line x1={0} y1={0} x2={x} y2={y} pathLength={1} />
                <circle className="stop" cx={x} cy={y} r={9} />
                <text x={x} y={y + (p.angle < 180 ? 36 : -36)} textAnchor="middle">{p.name}</text>
                <text className="min" x={x} y={y + (p.angle < 180 ? 56 : -17)} textAnchor="middle">{p.min} min, {p.km} km</text>
              </g>
            );
          })}
          <circle r={22} fill="#f69520" /><circle r={15.5} fill="#14110f" /><circle r={12.5} fill="#e01b22" /><circle r={6} fill="#dff0d3" />
        </svg>
      </div>
      <div className="isl-text">
        <h2 data-motion="title"><Split>Off the beaten track, twelve minutes from the party.</Split></h2>
        <ul>{PLACES.map((p) => <li key={p.name}><b>{p.name}</b> {p.what}</li>)}</ul>
        <p>The front desk rents motorbikes and cars, books tours and transfers, and knows the island well. There are around thirty beaches to choose from.</p>
        <div className="moon">
          <svg viewBox="-52 -52 104 104" aria-hidden="true"><circle r={50} fill="#2b2a3f" /><path d={moonPath(phase, 50)} fill="#fff3c4" /></svg>
          <p>{date ? <><b>Next full moon: {date}</b><span>{left}. Party dates can move by a day, so ask the hotel before you book your ferry.</span></> : <b>Full moon, every month</b>}</p>
        </div>
      </div>
    </section>
  );
}
