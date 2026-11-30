import type { Metadata } from "next";
import { Gabarito, Onest } from "next/font/google";
import { LayoutSwitcher } from "@/components/layouts/LayoutSwitcher";
import { LenisScroll } from "@/components/layouts/showcase/lenis-scroll";
import { ShambalaFooter } from "@/components/layouts/shambala/footer";
import { ShambalaNav } from "@/components/layouts/shambala/nav";
import { BlackFridayRibbon } from "@/components/layouts/shambala/ribbon";
import "./shambala.css";

export const metadata: Metadata = {
  title: {
    default: "La Casa Shambala — 200h Yoga Teacher Training in Thailand, Portugal & Spain",
    template: "%s · La Casa Shambala",
  },
  description:
    "Yoga Alliance certified 200-hour Hatha & Vinyasa teacher trainings in Koh Phangan, Monchique, Cádiz, Ibiza and Tenerife. See every 18-day course on the moon calendar.",
  robots: { index: false },
};

const display = Gabarito({ subsets: ["latin"], weight: ["500", "600"], variable: "--font-lcs-display" });
const body = Onest({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-lcs-body" });

export default function ShambalaLayout({ children }: { children: React.ReactNode }) {
  return (
    <div id="top" className={`lcs ${display.variable} ${body.variable} min-h-dvh`}>
      <LenisScroll />
      <ShambalaNav />
      <main>{children}</main>
      <ShambalaFooter />
      <BlackFridayRibbon />
      <LayoutSwitcher />
    </div>
  );
}
