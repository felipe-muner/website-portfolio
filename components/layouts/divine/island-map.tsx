"use client";

import { useEffect, useRef, useState } from "react";
import { COAST, HOTEL_AT, PLACES, ROADS } from "@/lib/layouts/divine-map";
import type { Vars } from "../trades/split";

/** The drawing plus a margin of sea, so that labels have somewhere to sit. */
const VIEW = { x: -80, y: -44, w: 1010, h: 880 };
const at = (x: number, y: number) => ({ left: `${((x - VIEW.x) / VIEW.w) * 100}%`, top: `${((y - VIEW.y) / VIEW.h) * 100}%` });

/**
 * The real island. Pick a place and the road from the hotel draws itself.
 * Until someone picks, the map tours the places on its own while it is on screen.
 */
export function IslandMap() {
  const [current, setCurrent] = useState(0);
  const [touring, setTouring] = useState(true);
  const map = useRef<HTMLDivElement>(null);
  const place = PLACES[current];

  useEffect(() => {
    const el = map.current;
    if (!el || !touring || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let visible = false;
    const watch = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }, { threshold: 0.4 });
    watch.observe(el);
    const timer = setInterval(() => { if (visible) setCurrent((i) => (i + 1) % PLACES.length); }, 3800);
    return () => {
      clearInterval(timer);
      watch.disconnect();
    };
  }, [touring]);

  return (
    <div className="isl-map" data-motion="map" ref={map}>
      <div className="chart">
        <svg viewBox={`${VIEW.x} ${VIEW.y} ${VIEW.w} ${VIEW.h}`} role="img" aria-label="Map of Koh Phangan with the hotel on the south coast">
          <path className="shallow" d={COAST} />
          <path className="land" d={COAST} />
          <path className="roads" d={ROADS} />
          <g key={place.id}>
            {place.route && <path className="route" d={place.route} pathLength={1} />}
            {place.dashed && <path className="dashed" d={place.dashed} />}
          </g>
          <circle className="ping" cx={HOTEL_AT.x} cy={HOTEL_AT.y} r={24} />
          <g transform={`translate(${HOTEL_AT.x} ${HOTEL_AT.y})`}><circle r={19} fill="#f69520" /><circle r={13.5} fill="#14110f" /><circle r={11} fill="#e01b22" /><circle r={5} fill="#fff" /></g>
        </svg>
        <span className="here" style={at(HOTEL_AT.x, HOTEL_AT.y)}>Le Divine Comedie</span>
        {PLACES.map((p, i) => (
          <button key={p.id} type="button" className="pin" data-side={p.side} data-over={p.over} aria-pressed={i === current} style={{ ...at(p.x, p.y), "--i": i } as Vars} onClick={() => { setTouring(false); setCurrent(i); }}>
            <span>{p.id === "viewpoint" ? "Bottle Beach\nViewpoint" : p.name}</span>
          </button>
        ))}
        <span className="north" aria-hidden="true"><i />N</span>
      </div>
      <div className="stop-card" key={place.id}>
        <h3>{place.name}</h3>
        <p>{place.what}</p>
        <p className="how">{place.how}</p>
      </div>
      <p className="credit">Map data © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap contributors</a>. Driving times are estimates.</p>
    </div>
  );
}
