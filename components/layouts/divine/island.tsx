"use client";

import { nextFullMoon } from "@/lib/layouts/divine";
import { Split } from "../trades/split";
import { IslandMap } from "./island-map";
import { useNow } from "./use-now";

const DAY = 86_400_000;
const MONTH = 29.530588861;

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
      <IslandMap />
      <div className="isl-text">
        <h2 data-motion="title"><Split>Off the beaten track, twelve minutes from the party.</Split></h2>
        <p>The front desk rents motorbikes and cars, books tours and transfers, and knows the island well. There are around thirty beaches to choose from.</p>
        <div className="moon">
          <svg viewBox="-52 -52 104 104" aria-hidden="true"><circle r={50} fill="#2b2a3f" /><path d={moonPath(phase, 50)} fill="#fff3c4" /></svg>
          <p>{date ? <><b>Next full moon: {date}</b><span>{left}. Party dates can move by a day, so ask the hotel before you book your ferry.</span></> : <b>Full moon, every month</b>}</p>
        </div>
      </div>
    </section>
  );
}
