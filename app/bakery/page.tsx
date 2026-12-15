import type { Metadata } from "next";
import { Bricolage_Grotesque, Host_Grotesk, Playpen_Sans } from "next/font/google";
import { LayoutSwitcher } from "@/components/layouts/LayoutSwitcher";
import { OkapiMotion } from "@/components/layouts/bakery/okapi-motion";
import { OKAPI_MARKUP } from "@/lib/layouts/bakery-markup";
import "./bakery.css";

export const metadata: Metadata = {
  title: "Okapi Bakehouse — bakes worth getting up for",
  description:
    "Okapi Bakehouse is a neighborhood bakery and coffee counter. New bakes on the 1st of every month, boxes of six pre-ordered tonight and collected warm from 7 am, celebration cakes and office catering.",
  robots: { index: false },
};

// Bricolage keeps its optical-size axis (tighter display cuts at headline sizes) and its width
// axis (the oven list squeezes and widens each line as it scrolls past).
const display = Bricolage_Grotesque({ subsets: ["latin"], axes: ["opsz", "wdth"], variable: "--font-okapi-display" });
const body = Host_Grotesk({ subsets: ["latin"], variable: "--font-okapi-body" });
const hand = Playpen_Sans({ subsets: ["latin"], weight: ["500"], variable: "--font-okapi-hand" });

export default function BakeryPage() {
  return (
    <>
      <div
        id="okapi"
        className={`okapi m-text ${display.variable} ${body.variable} ${hand.variable}`}
        dangerouslySetInnerHTML={{ __html: OKAPI_MARKUP }}
      />
      <OkapiMotion rootId="okapi" />
      <LayoutSwitcher />
    </>
  );
}
