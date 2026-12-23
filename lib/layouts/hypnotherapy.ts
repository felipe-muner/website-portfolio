// REAL content: a redesign concept for reprogramandtransform.com (Dominique L. Versini).
// Prices, session contents and reviews come from the live site, read 2026-12-23.
// Reviews are verbatim excerpts; "…" marks where text was left out.

export const PRACTICE = {
  name: "Reprogram & Transform",
  person: "Dominique L. Versini",
  email: "dominique@reprogramandtransform.com",
  phone: "+1 (612) 860-3825",
  phoneHref: "+16128603825",
  site: "https://www.reprogramandtransform.com",
  google: "https://share.google/KpcRZMUGVxbGTClCf",
} as const;

export const REASONS = [
  "Anxiety & stress",
  "Sleep",
  "Quitting smoking",
  "Emotional eating",
  "Phobias & fears",
  "Self-esteem",
  "Relationships",
  "Career blocks",
  "Addictions",
  "Unwanted habits",
] as const;
export type Reason = (typeof REASONS)[number];

export interface Step { title: string; text: string }
export const STEPS: readonly Step[] = [
  { title: "Settle", text: "You relax deeply. You stay aware and in control the whole time, and your mind becomes more open to change." },
  { title: "Find the root", text: "Guided questions trace today’s struggle back to where it began: when, where and why the belief was formed." },
  { title: "Loosen it", text: "Regression, visualization and reframing help you let go of the old belief, so a new response has room to form." },
  { title: "Make it stick", text: "You go home with a recording made for you, and listen to it every day for at least 21 days." },
];

export type SessionId = "focused" | "extended" | "deep";
export interface Session {
  id: SessionId;
  name: string;
  /** Shown length, and the longest it runs in minutes: the strand is drawn to this scale. */
  length: string;
  minutes: number;
  price: number;
  text: string;
  includes: readonly string[];
}
export const SESSIONS: readonly Session[] = [
  {
    id: "focused", name: "Focused Hypnosis", length: "60 minutes", minutes: 60, price: 250,
    text: "Targeted support for one thing: anxiety, stress, a craving or a habit.",
    includes: ["Work on one specific issue", "Practical tools to calm the nervous system or change habits"],
  },
  {
    id: "extended", name: "Extended Hypnosis", length: "90 minutes", minutes: 90, price: 500,
    text: "More time for emotional or behavioral patterns that show up in several parts of life.",
    includes: ["Your own hypnosis recording", "One follow-up check-in within three weeks"],
  },
  {
    id: "deep", name: "RTT® Deep Session", length: "2 to 2.5 hours", minutes: 150, price: 800,
    text: "For long-standing patterns that may go back to earlier experiences or beliefs.",
    includes: ["Hypnosis with regression and reframing", "Your own transformational recording", "21-day listening practice", "Three follow-up check-ins"],
  },
];
export const LONGEST = 150;

export const QUESTIONS = [
  { q: "What does hypnosis feel like?", a: "Some people feel deeply relaxed, similar to meditation. Others stay aware and simply notice their attention becoming more focused. Both are completely normal." },
  { q: "Will I lose control?", a: "No. Hypnosis is a state of focused attention, not sleep or loss of control. You remain aware and able to respond throughout the session." },
  { q: "Does it work online?", a: "Yes. Guided relaxation and deep focus can be done while you stay somewhere safe and familiar, at home or traveling." },
  { q: "How many sessions will I need?", a: "It depends on the pattern. Some issues shift within a single session, others benefit from more. You decide together after the first one, and there is never any obligation to continue." },
  { q: "How will I notice the change?", a: "Some clients feel lighter right after a session. For others it unfolds over days or weeks, or only becomes clear when they look back." },
] as const;

export const REVIEWS = [
  { who: "Ron Coleman", when: "August 2025", text: "At first, I was skeptical and thought this would never work. … This is the longest I’ve gone without alcohol, and I am truly grateful for everything Dominique has done for me." },
  { who: "Brad Brown", when: "April 2025", text: "Like a lot of people who think that hypnosis won’t work on them, I thought that my mind was too controlling … My fifty years of smoking were over, gone for good." },
  { who: "Chelsea Ishizuka", when: "May 2025", text: "She has a great balance of caring but also getting straight to the point, and her recordings are especially personalized and intuitive." },
] as const;

/** One listening day as a strand: a knot on day 1, almost a straight line on day 21. */
export function dayPath(day: number): string {
  const k = Math.pow(1 - (day - 1) / 20, 1.3);
  const points: string[] = [];
  for (let i = 0; i <= 60; i++) {
    const t = i / 60;
    const hold = Math.sin(Math.PI * t) ** 2;
    const x = 4 + 92 * t + k * hold * 27 * Math.sin(t * 19 + day);
    const y = 30 + k * hold * 23 * Math.cos(t * 23 + day * 1.7) + (1 - k) * 3 * Math.sin(t * Math.PI * 2);
    points.push(`${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return `M${points.join("L")}`;
}
