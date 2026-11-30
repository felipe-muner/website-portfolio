import type { Metadata } from "next";
import Link from "next/link";
import { WaitlistForm } from "@/components/layouts/shambala/forms";
import { Icon } from "@/components/layouts/shambala/icons";
import { Btn, Frame, Head, PageHero } from "@/components/layouts/shambala/ui";
import { BASE, NEW_LOCATION, WHY_US } from "@/lib/layouts/shambala";
import { SHAMBALA_LOCATIONS, formatMoney, fromPrice } from "@/lib/layouts/shambala-locations";

export const metadata: Metadata = {
  title: "Locations",
  description: "Koh Phangan, Monchique, Cádiz, Ibiza, Arafo and La Finca: the six homes of La Casa Shambala's 200h yoga teacher training.",
};

export default function LocationsPage() {
  return (
    <>
      <PageHero image="/img/shambala/ib/hero.webp" kicker="Select your paradise" title="Six Homes In Three Countries" lead={WHY_US.join(" ")} />

      <section className="lcs-sec" aria-label="Locations">
        <div className="lcs-wrap lcs-ridges">
          {SHAMBALA_LOCATIONS.map((l) => (
            <article key={l.slug} className="lcs-ridge">
              <Frame src={l.hero} alt={l.place} className="lcs-in-frame" sizes="(min-width: 1320px) 1320px, 100vw" />
              <div className="lcs-ridge__card lcs-glass">
                <p className="lcs-badge">
                  <Icon name="pin" /> {l.venue} · {l.region}
                </p>
                <h2 className="lcs-ridge__name">{l.place}</h2>
                {l.greeting && <p className="font-semibold">{l.greeting}</p>}
                <p>{l.blurb}</p>
                <div className="lcs-ridge__facts">
                  <span className="lcs-badge">
                    <Icon name="calendar" /> {l.dates.length} dates
                  </span>
                  <span className="lcs-badge">
                    <Icon name="bed" /> from {formatMoney(fromPrice(l), l.currency)}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-4">
                  <Btn href={`${BASE}/locations/${l.slug}#book`}>Book now</Btn>
                  <Link href={`${BASE}/locations/${l.slug}`} className="lcs-link text-[15px]">
                    Venue details
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="new-location" className="lcs-sec lcs-sec--rose" aria-labelledby="new-title">
        <Head
          id="new-title"
          kicker="New location"
          title={
            <>
              {NEW_LOCATION.title}
              <br />
              {NEW_LOCATION.line}
            </>
          }
          lead={
            <>
              <p className="mb-6 text-[var(--c2)]">A new venue in Portugal is on its way. Join the waitlist and hear first when its dates open.</p>
              <WaitlistForm />
            </>
          }
        />
      </section>
    </>
  );
}
