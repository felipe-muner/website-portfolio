"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { LONGEST, PRACTICE, QUESTIONS, REASONS, REVIEWS, SESSIONS, STEPS, dayPath, type Reason, type SessionId } from "@/lib/layouts/hypnotherapy";
import { Split, type Vars } from "../trades/split";
import { scrollToScene, useTradeMotion } from "../trades/use-trade-motion";
import { Strands, type StrandState } from "./strands";

const HERO_AT = [0.72, 0.5] as const;
const HERO_AT_NARROW = [0.5, 0.74] as const;
const WORK_AT = [0.68, 0.5] as const;
const WORK_AT_NARROW = [0.5, 0.32] as const;
const DAYS = Array.from({ length: 21 }, (_, i) => i + 1);

/** Where the thread is at each point of the pinned story. */
function storyAt(p: number): StrandState {
  const loosen = Math.min(1, Math.max(0, (p - 0.46) / 0.28));
  return {
    knot: 1 - loosen * loosen * (3 - 2 * loosen),
    focus: p > 0.23 && p < 0.72 ? 1 : 0,
    voice: p > 0.76 ? 1 : 0,
  };
}

export function Unknot() {
  const heroState = useRef<StrandState>({ knot: 1, focus: 0, voice: 0 });
  const workState = useRef<StrandState>({ knot: 1, focus: 0, voice: 0 });
  const [step, setStep] = useState(0);
  const [held, setHeld] = useState(false);
  const [reasons, setReasons] = useState<readonly Reason[]>([]);
  const [sessionId, setSessionId] = useState<SessionId | null>(null);
  const [place, setPlace] = useState<"online" | "in person" | null>(null);
  const [name, setName] = useState("");
  const [note, setNote] = useState("");

  useTradeMotion(".unknot", (scene, p) => {
    if (scene !== "work") return;
    workState.current = storyAt(p);
    setStep(Math.min(STEPS.length - 1, Math.floor(p * STEPS.length)));
  });

  const hold = (on: boolean) => {
    heroState.current = { knot: on ? 0 : 1, focus: 0, voice: 0 };
    setHeld(on);
  };
  const toggle = (reason: Reason) => setReasons((all) => (all.includes(reason) ? all.filter((r) => r !== reason) : [...all, reason]));

  const session = SESSIONS.find((s) => s.id === sessionId);
  const message = [
    `Hi Dominique${name.trim() ? `, this is ${name.trim()}` : ""}.`,
    "I'd like to book a free discovery call.",
    reasons.length > 0 && `I'd like help with: ${reasons.join(", ").toLowerCase()}.`,
    session && `I'm interested in the ${session.name.replace(/ Session$/, "")} session (${session.length}).`,
    place && `I'd prefer to meet ${place}.`,
    note.trim(),
  ].filter(Boolean).join(" ");
  const mail = `mailto:${PRACTICE.email}?subject=${encodeURIComponent("Free discovery call")}&body=${encodeURIComponent(message)}`;

  return (
    <>
      <header className="bar">
        <a className="logo" href="#top"><Image src="/img/layouts/hypno-swan.png" alt="" width={44} height={44} />{PRACTICE.name}</a>
        <nav aria-label="Main"><a href="#work">How it works</a><a href="#sessions">Sessions</a><a href="#dominique">Dominique</a><a href="#stories">Stories</a></nav>
        <a className="btn" href="#call">Book a free call</a>
      </header>

      <section className="hero" id="top">
        <Strands state={heroState} at={HERO_AT} atNarrow={HERO_AT_NARROW} color="#2a9d98" gold="#c08a1e" drawIn />
        <div className="hero-text">
          <h1><Split>Old patterns can come undone.</Split></h1>
          <p>Hypnosis and Rapid Transformational Therapy® with {PRACTICE.person}, online or in person in Minneapolis.</p>
          <div className="actions"><a className="btn" href="#call">Book a free call</a><a className="link" href="#work">See how it works</a></div>
        </div>
        <button
          type="button"
          className="hold"
          aria-pressed={held}
          onPointerDown={() => hold(true)}
          onPointerUp={() => hold(false)}
          onPointerLeave={() => hold(false)}
          onPointerCancel={() => hold(false)}
          onKeyDown={(e) => { if ((e.key === " " || e.key === "Enter") && !e.repeat) hold(true); }}
          onKeyUp={() => hold(false)}
          onBlur={() => hold(false)}
          onContextMenu={(e) => e.preventDefault()}
        >
          <i aria-hidden="true" />{held ? "Breathe out slowly" : "Press, hold and breathe out"}
        </button>
      </section>

      <section className="reasons" id="reasons">
        <h2 data-motion="title"><Split>What keeps pulling you back?</Split></h2>
        <p>Choose as many as you like. They go into your message to Dominique at the end.</p>
        <div className="reason-list" data-motion="list">
          {REASONS.map((r, i) => <button key={r} type="button" style={{ "--i": i } as Vars} aria-pressed={reasons.includes(r)} onClick={() => toggle(r)}>{r}</button>)}
        </div>
      </section>

      <section className="work" id="work" data-scene="work">
        <div className="stage">
          <Strands state={workState} at={WORK_AT} atNarrow={WORK_AT_NARROW} color="#6cc9c3" gold="#f0b945" />
          <div className="work-text">
            <h2>How a session works</h2>
            <ol>
              {STEPS.map((s, i) => (
                <li key={s.title} className={i === step ? "on" : i < step ? "past" : ""}>
                  <h3>{s.title}</h3><p>{s.text}</p>
                </li>
              ))}
            </ol>
            <div className="rail" role="group" aria-label="Go to a step">
              {STEPS.map((s, i) => <button key={s.title} type="button" aria-current={i === step ? "step" : undefined} onClick={() => scrollToScene("work", (i + 0.5) / STEPS.length)}>{s.title}</button>)}
            </div>
          </div>
        </div>
      </section>

      <section className="days">
        <div>
          <h2 data-motion="title"><Split>Then 21 days of listening</Split></h2>
          <p>Repetition built the old pattern, and repetition builds the new one. With a Deep Session, Dominique also checks in with you three times along the way.</p>
        </div>
        <ol data-motion="days" aria-label="21 days, from a knot to a smooth line">
          {DAYS.map((d) => <li key={d} style={{ "--i": d } as Vars}><svg viewBox="0 0 100 60" aria-hidden="true"><path d={dayPath(d)} pathLength={1} /></svg><span>{d}</span></li>)}
        </ol>
      </section>

      <section className="sessions" id="sessions">
        <h2 data-motion="title"><Split>Choose how deep to go</Split></h2>
        <p>Every session starts with a conversation about what you need. Not sure which one? The first call is free.</p>
        <div className="session-list">
          {SESSIONS.map((s) => (
            <article key={s.id} className={s.id === sessionId ? "picked" : ""}>
              <div className="length" data-motion="length" style={{ "--len": s.minutes / LONGEST } as Vars}><i aria-hidden="true" /><span>{s.length}</span></div>
              <div><h3>{s.name}</h3><p>{s.text}</p></div>
              <ul>{s.includes.map((x) => <li key={x}>{x}</li>)}</ul>
              <div className="pick"><b>${s.price}</b><button type="button" className="btn" aria-pressed={s.id === sessionId} onClick={() => setSessionId(s.id === sessionId ? null : s.id)}>{s.id === sessionId ? "Chosen" : "Choose"}<span className="sr"> {s.name}</span></button></div>
            </article>
          ))}
        </div>
      </section>

      <section className="who" id="dominique">
        <div className="photo" data-motion="photo"><div><Image src="/img/layouts/hypno-dominique.webp" alt="Dominique Versini standing in her office beside her three framed certificates" width={1500} height={1096} sizes="(max-width: 960px) 100vw, 55vw" /></div></div>
        <div>
          <h2 data-motion="title"><Split>Hello, I’m Dominique</Split></h2>
          <p>I work with people who feel overwhelmed, disconnected, or caught in patterns that no longer reflect who they want to be.</p>
          <p>I have lived and worked across different countries and cultures, and spent many years observing how people adapt, cope and learn to feel safe. I listen carefully and respond to what emerges, at your pace.</p>
          <p className="certs">Certified Hypnotherapist, RTT® Practitioner</p>
        </div>
      </section>

      <section className="stories" id="stories">
        <h2 data-motion="title"><Split>In their words</Split></h2>
        <div data-motion="list">{REVIEWS.map((r, i) => <blockquote key={r.who} style={{ "--i": i } as Vars}><p>{r.text}</p><cite>{r.who}, {r.when}</cite></blockquote>)}</div>
        <a className="link" href={PRACTICE.google}>Read the reviews on Google</a>
      </section>

      <section className="questions">
        <h2 data-motion="title"><Split>Before you close your eyes</Split></h2>
        <div data-motion="list">{QUESTIONS.map((f, i) => <details key={f.q} style={{ "--i": i } as Vars}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div>
      </section>

      <section className="call" id="call">
        <div className="call-side">
          <Image src="/img/layouts/hypno-portrait.webp" alt="Dominique Versini" width={900} height={1038} sizes="(max-width: 960px) 60vw, 30vw" />
          <p><a href={`tel:${PRACTICE.phoneHref}`}>{PRACTICE.phone}</a><br /><a href={`mailto:${PRACTICE.email}`}>{PRACTICE.email}</a></p>
        </div>
        <form onSubmit={(e) => { e.preventDefault(); window.location.href = mail; }}>
          <h2 data-motion="title"><Split>Start with a free call</Split></h2>
          <label htmlFor="un-name">Your name<input id="un-name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} /></label>
          <fieldset><legend>Where would you like to meet?</legend>{(["online", "in person"] as const).map((x) => <button key={x} type="button" aria-pressed={place === x} onClick={() => setPlace(place === x ? null : x)}>{x === "online" ? "Online" : "In person, Minneapolis"}</button>)}</fieldset>
          <label htmlFor="un-note">Anything you’d like to add?<textarea id="un-note" rows={3} value={note} onChange={(e) => setNote(e.target.value)} /></label>
          <div className="letter" aria-live="polite"><span>Your message</span><p>{message}</p></div>
          <div className="actions"><button type="submit" className="btn">Write the email</button><small>Opens your email app. You press send.</small></div>
        </form>
      </section>

      <footer className="foot"><span>Hypnotherapy works alongside medical care. It doesn’t replace it.</span><span><a href={`${PRACTICE.site}/privacy-policy`}>Privacy</a> <a href={`${PRACTICE.site}/terms-and-conditions`}>Terms</a></span><span>Redesign concept by Felipe Muner</span></footer>
    </>
  );
}
