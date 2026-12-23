import type { Metadata } from "next";
import { Afacad_Flux } from "next/font/google";
import { LayoutSwitcher } from "@/components/layouts/LayoutSwitcher";
import { Unknot } from "@/components/layouts/unknot/unknot";
import "./unknot.css";

export const metadata: Metadata = {
  title: "Reprogram & Transform: old patterns can come undone",
  description: "Redesign concept for a hypnotherapist: a knot of threads that loosens as you scroll, sessions drawn to length and a message that writes itself.",
  robots: { index: false },
};

const flux = Afacad_Flux({ subsets: ["latin"], axes: ["slnt"], variable: "--font-un" });

export default function HypnotherapyPage() {
  return (
    <>
      <div className={`unknot ${flux.variable}`}><Unknot /></div>
      <LayoutSwitcher />
    </>
  );
}
