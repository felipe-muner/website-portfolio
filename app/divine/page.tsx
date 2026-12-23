import type { Metadata } from "next";
import { Albert_Sans, League_Spartan } from "next/font/google";
import { LayoutSwitcher } from "@/components/layouts/LayoutSwitcher";
import { Divine } from "@/components/layouts/divine/divine";
import "./divine.css";

export const metadata: Metadata = {
  title: "Le Divine Comedie, a handmade hotel on Baan Tai beach",
  description: "Redesign concept for a boutique hotel in Koh Phangan: the logo laid in mosaic opens onto the pool, a day in three acts, rooms drawn to scale and the restaurant's real menu.",
  robots: { index: false },
};

const display = League_Spartan({ subsets: ["latin"], variable: "--font-dv" });
const text = Albert_Sans({ subsets: ["latin"], variable: "--font-dv-text" });

export default function DivinePage() {
  return (
    <>
      <div className={`divine ${display.variable} ${text.variable}`}><Divine /></div>
      <LayoutSwitcher />
    </>
  );
}
