import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { LayoutSwitcher } from "@/components/layouts/LayoutSwitcher";
import { BallastMotion } from "@/components/layouts/ballast/ballast-motion";
import { BALLAST_MARKUP } from "@/lib/layouts/ballast-markup";
import "./ballast.css";

export const metadata: Metadata = {
  title: "Ballast Training Club — heavy is a place to start",
  description:
    "Ballast is an island gym with five kinds of training under one roof: strength, cross-training, race prep, Muay Thai and mobility. Day passes, monthly passes, ice bath and steam room.",
  robots: { index: false },
};

const sans = Geist({ subsets: ["latin"], variable: "--font-ballast" });

export default function GymV7Page() {
  return (
    <>
      <div
        id="ballast"
        className={`ballast ${sans.variable}`}
        dangerouslySetInnerHTML={{ __html: BALLAST_MARKUP }}
      />
      <BallastMotion rootId="ballast" />
      <LayoutSwitcher />
    </>
  );
}
