import type { Metadata } from "next";
import Link from "next/link";
import { VoucherForm } from "@/components/layouts/shambala/forms";
import { BulletList, Frame, Head, PageHero } from "@/components/layouts/shambala/ui";
import { BASE, GIFT_VOUCHER } from "@/lib/layouts/shambala";
import { SHAMBALA_LOCATIONS } from "@/lib/layouts/shambala-locations";

export const metadata: Metadata = {
  title: "Gift Voucher",
  description: "Give the gift of transformation: €200, €500 and €1000 vouchers for La Casa Shambala yoga courses.",
};

export default function GiftVoucherPage() {
  return (
    <>
      <PageHero image="/img/shambala/gallery/kp-5.webp" kicker="Gift voucher" title="Give The Gift Of Transformation" lead={GIFT_VOUCHER.intro} />

      <section className="lcs-sec lcs-contact" aria-labelledby="voucher-title">
        <div className="lcs-wrap lcs-contact__inner">
          <div className="grid content-start gap-6">
            <h2 id="voucher-title" className="lcs-t3">
              How It Works
            </h2>
            <ol className="grid gap-4">
              {GIFT_VOUCHER.steps.map((s, i) => (
                <li key={s} className="lcs-leg !border-[color-mix(in_srgb,var(--c2)_20%,transparent)]">
                  <span className="lcs-leg__step">{i + 1}</span>
                  <span>{s}</span>
                </li>
              ))}
            </ol>
            <div className="lcs-surface grid gap-2">
              <p className="lcs-t4">Have a voucher?</p>
              <p className="lcs-muted text-[15px]">To redeem a voucher purchased for you, tick “Have a voucher?” on the booking form of any location and enter your code.</p>
              <div className="flex flex-wrap gap-5">
                <Link className="lcs-link" href={`${BASE}/dates`}>
                  Redeem voucher
                </Link>
                <Link className="lcs-link" href={`${BASE}/policies/terms-of-booking`}>
                  See terms &amp; conditions
                </Link>
                <Link className="lcs-link" href={`${BASE}/contact`}>
                  Contact us
                </Link>
              </div>
            </div>
          </div>
          <VoucherForm />
        </div>
      </section>

      <section className="lcs-sec" aria-labelledby="why-title">
        <Head id="why-title" title="Why Choose Us?" lead={<BulletList items={GIFT_VOUCHER.why} />} />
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
