import type { Metadata } from "next";
import Link from "next/link";
import { Countdown } from "@/components/layouts/shambala/ribbon";
import { Btn, Btn2, BulletList, Frame, Head, PageHero } from "@/components/layouts/shambala/ui";
import { BASE, BLACK_FRIDAY, OFFERS, WHY_US } from "@/lib/layouts/shambala";
import { SHAMBALA_LOCATIONS } from "@/lib/layouts/shambala-locations";

export const metadata: Metadata = {
  title: "Offers",
  description: "Black Friday, Early Bird, Bring a Friend and Thai Locals offers on La Casa Shambala yoga teacher trainings.",
};

export default function OffersPage() {
  return (
    <>
      <PageHero image="/img/shambala/gallery/ib-1.webp" kicker="Offers" title="Your Journey To Transformation Starts Here" lead="Discover exclusive offers crafted to elevate your path: Black Friday 🦋 save up to €300 · Early Birds 🐛 save €300 (฿10,000) · Bring a Friend, save €200 each · Thai Locals, save 25%." />

      <section id="black-friday" className="lcs-sec lcs-sec--night scroll-mt-20" aria-labelledby="bf-title">
        <div className="lcs-wrap lcs-split">
          <div className="grid content-start gap-6">
            <p className="lcs-kicker text-[var(--c7)]">Black Friday offer 🦋</p>
            <h2 id="bf-title" className="lcs-t3">
              {BLACK_FRIDAY.headline}
            </h2>
            <div className="grid gap-1 text-[var(--c7)]">
              {BLACK_FRIDAY.poem.map((l) => (
                <p key={l} className="lcs-t6">
                  {l}
                </p>
              ))}
            </div>
            <div className="grid gap-1">
              {BLACK_FRIDAY.offer.map((o) => (
                <p key={o} className="lcs-t4">
                  {o}
                </p>
              ))}
            </div>
            <Countdown endsAt={BLACK_FRIDAY.endsAt} endedText="The Black Friday offer has ended. Our other offers are below." />
            <p className="text-[14px] text-[var(--c7)]">Offer expires midnight on Monday 30 Nov CET.</p>
          </div>
          <div className="lcs-glass lcs-glass--dark grid content-start gap-5">
            <p className="lcs-t4">Location &amp; dates</p>
            <ul className="lcs-table__items">
              {BLACK_FRIDAY.dates.map((d) => (
                <li key={d.place + d.dates} style={{ borderColor: "color-mix(in srgb, white 16%, transparent)" }}>
                  <span>{d.place}</span>
                  <span>{d.dates}</span>
                </li>
              ))}
            </ul>
            <p className="lcs-t4">How it works</p>
            <ol className="grid gap-2 text-[15px] text-[var(--c7)]">
              {BLACK_FRIDAY.steps.map((s, i) => (
                <li key={s}>
                  {i + 1}. {s}
                </li>
              ))}
            </ol>
            <p className="lcs-t5">Terms &amp; conditions</p>
            <ul className="grid gap-1 text-[14px] text-[var(--c7)]">
              {BLACK_FRIDAY.terms.map((t) => (
                <li key={t}>· {t}</li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3">
              <Btn href={`${BASE}/dates`} light>
                Select your location
              </Btn>
              <Link href={`${BASE}/contact`} className="lcs-link self-center">
                Contact us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {OFFERS.map((o, i) => (
        <section key={o.id} id={o.id} className={`lcs-sec ${i % 2 ? "lcs-sec--white" : ""}`} aria-labelledby={`${o.id}-title`}>
          <Head id={`${o.id}-title`} kicker={`${o.emoji} ${o.saving}`} title={o.title} lead={<p>{o.intro[0]}</p>} />
          <div className="lcs-wrap lcs-split">
            <div className="grid content-start gap-6">
              {o.intro.slice(1).map((p) => (
                <p key={p.slice(0, 30)} className="lcs-t6 lcs-muted">
                  {p}
                </p>
              ))}
              {o.note && <p className="lcs-surface text-[15px]">{o.note}</p>}
              {o.lists?.map((l) => (
                <div key={l.title}>
                  <p className="lcs-t4 mb-3">{l.title}</p>
                  <BulletList items={l.items} />
                </div>
              ))}
            </div>
            <div className="lcs-surface grid content-start gap-5">
              <p className="lcs-t5 lcs-muted">Use code</p>
              <p className="font-[family-name:var(--display)] text-[clamp(44px,5vw,72px)] leading-none tracking-[-0.03em]">{o.code}</p>
              <p className="lcs-t4">How it works</p>
              <ol className="lcs-muted grid gap-2 text-[15px]">
                {o.steps.map((s, n) => (
                  <li key={s}>
                    {n + 1}. {s}
                  </li>
                ))}
              </ol>
              <p className="lcs-t5">Terms &amp; conditions</p>
              <ul className="lcs-muted grid gap-1 text-[14px]">
                {o.terms.map((t) => (
                  <li key={t}>· {t}</li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-3">
                <Btn href={o.id === "thai-locals" ? `${BASE}/locations/koh-phangan#dates` : `${BASE}/dates`}>{o.id === "thai-locals" ? "Choose your dates" : "Select your location"}</Btn>
                <Btn2 href={`${BASE}/contact`}>Contact us</Btn2>
              </div>
            </div>
          </div>
        </section>
      ))}

      <section className="lcs-sec lcs-sec--rose" aria-labelledby="paradise-title">
        <Head id="paradise-title" title="Select Your Paradise" lead={<BulletList items={WHY_US} />} />
        <div className="lcs-wrap lcs-grid-3">
          {SHAMBALA_LOCATIONS.map((l) => (
            <Link key={l.slug} href={`${BASE}/locations/${l.slug}`} className="grid gap-3">
              <Frame src={l.card} alt={l.place} className="aspect-[4/3]" sizes="(min-width: 1024px) 33vw, 100vw" />
              <p className="lcs-t4">{l.place}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
