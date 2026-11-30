import type { Metadata } from "next";
import Link from "next/link";
import { SubscribeForm } from "@/components/layouts/shambala/forms";
import { Btn2, BulletList, Frame, Head, PageHero } from "@/components/layouts/shambala/ui";
import { BASE, SHAMBALA, WEBINAR } from "@/lib/layouts/shambala";
import { SHAMBALA_LOCATIONS } from "@/lib/layouts/shambala-locations";

export const metadata: Metadata = {
  title: "Free Live Webinar",
  description: "A real conversation about becoming a yoga teacher: free live Q&A about La Casa Shambala's 200-hour training.",
};

export default function WebinarPage() {
  return (
    <>
      <PageHero image="/img/shambala/gallery/al-4.webp" kicker={`Free live webinar · ${WEBINAR.when}`} title={WEBINAR.title} lead={WEBINAR.intro[0]}>
        <div className="lcs-op__card-r lcs-glass grid gap-3">
          <p className="lcs-t4">Sign up for free</p>
          <p className="lcs-muted text-[14px]">{WEBINAR.when}</p>
          <a href="#signup" className="lcs-btn self-start">
            <span className="lcs-btn__label">
              <span className="lcs-btn__text">Save my seat</span>
            </span>
            <span className="lcs-btn__icon">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M7 17 17 7M8 7h9v9" />
              </svg>
            </span>
          </a>
        </div>
      </PageHero>

      <section className="lcs-sec" aria-labelledby="conv-title">
        <Head id="conv-title" title="Not A Sales Pitch" lead={<p>{WEBINAR.intro[2]}</p>} />
        <div className="lcs-wrap lcs-split">
          <p className="lcs-t6 lcs-muted">{WEBINAR.intro[1]}</p>
          <div className="grid gap-10">
            {WEBINAR.sections.map((s) => (
              <div key={s.title} className="grid gap-3 lcs-in">
                <h3 className="lcs-t4">{s.title}</h3>
                {s.body.map((p) => (
                  <p key={p.slice(0, 30)} className="lcs-muted">
                    {p}
                  </p>
                ))}
                {s.list && (
                  <>
                    <p className="font-semibold">You’ll learn:</p>
                    <BulletList items={s.list} />
                  </>
                )}
                {s.after?.map((p) => (
                  <p key={p.slice(0, 30)} className="lcs-muted">
                    {p}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="lcs-sec lcs-sec--white" aria-labelledby="six-title">
        <Head id="six-title" title="Our 6 Locations: Find The Right One For You" lead={<p>{WEBINAR.locationsNote}</p>} />
        <div className="lcs-wrap lcs-grid-3">
          {SHAMBALA_LOCATIONS.map((l) => (
            <Link key={l.slug} href={`${BASE}/locations/${l.slug}`} className="grid gap-3">
              <Frame src={l.card} alt={l.place} className="aspect-[4/3]" sizes="(min-width: 1024px) 33vw, 100vw" />
              <p className="lcs-t4">{l.place}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="lcs-sec lcs-sec--night" aria-labelledby="for-title">
        <div className="lcs-wrap lcs-split">
          <div className="grid content-start gap-5">
            <h2 id="for-title" className="lcs-t3">
              Who This Webinar Is For
            </h2>
            <BulletList items={WEBINAR.forYou} />
          </div>
          <div className="lcs-glass lcs-glass--dark grid content-start gap-4">
            <p className="lcs-t4">{WEBINAR.gift.title}</p>
            <p className="text-[var(--c7)]">{WEBINAR.gift.intro}</p>
            <p className="font-semibold">This course will teach you:</p>
            <ul className="grid gap-1 text-[var(--c7)]">
              {WEBINAR.gift.teaches.map((t) => (
                <li key={t}>✓ {t}</li>
              ))}
            </ul>
            <p className="font-semibold">It includes:</p>
            <ul className="grid gap-1 text-[var(--c7)]">
              {WEBINAR.gift.includes.map((t) => (
                <li key={t}>✓ {t}</li>
              ))}
            </ul>
            <p className="text-[var(--c7)]">{WEBINAR.gift.outro}</p>
            <div>
              <Btn2 href={SHAMBALA.online.zeroToYogi} external>
                Learn more about Zero to Yogi
              </Btn2>
            </div>
          </div>
        </div>
      </section>

      <section className="lcs-sec" aria-labelledby="host-title">
        <div className="lcs-wrap lcs-split items-center">
          <Frame src="/img/shambala/teachers/irene-sanchez.webp" alt={WEBINAR.host.name} className="lcs-in-frame aspect-[4/5] max-w-[520px]" />
          <div className="grid gap-4">
            <p className="lcs-kicker">Your host</p>
            <h2 id="host-title" className="lcs-t3">
              {WEBINAR.host.name}
            </h2>
            {WEBINAR.host.bio.map((p) => (
              <p key={p.slice(0, 30)} className="lcs-muted">
                {p}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section id="signup" className="lcs-sec lcs-contact scroll-mt-20" aria-labelledby="signup-title">
        <div className="lcs-wrap lcs-contact__inner">
          <div>
            <h2 id="signup-title" className="lcs-t2 lcs-contact__title">
              Join Our Free Webinar
            </h2>
            {WEBINAR.close.map((l) => (
              <p key={l} className="lcs-t6">
                {l}
              </p>
            ))}
          </div>
          <div className="lcs-surface grid gap-4">
            <p className="lcs-t4">{WEBINAR.when}</p>
            <SubscribeForm cta="Sign up for free" done="You’re in! The webinar link and your Zero to Yogi gift are on their way to your inbox." />
          </div>
        </div>
      </section>
    </>
  );
}
