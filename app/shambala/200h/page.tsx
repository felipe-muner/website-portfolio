import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/layouts/shambala/icons";
import { Btn, Btn2, BulletList, Frame, Head, PageHero, Paragraphs } from "@/components/layouts/shambala/ui";
import { BASE, CURRICULUM_200H, INCLUSIONS_200H, PROGRAM_200H, SCHEDULE_COURSE, SHAMBALA, TRIPADVISOR, WRITTEN_TESTIMONIALS, YOGA_IS } from "@/lib/layouts/shambala";
import { SHAMBALA_LOCATIONS, formatMoney, fromPrice } from "@/lib/layouts/shambala-locations";

export const metadata: Metadata = {
  title: "200 Hour Yoga Teacher Training",
  description: "What a 200-hour YTTC with La Casa Shambala is: 18 days, Hatha & Vinyasa, the full curriculum, inclusions and daily schedule.",
};

export default function Program200h() {
  return (
    <>
      <PageHero image="/img/shambala/home/mala.webp" kicker="200h YTTC · RYT200" title="What Is 200 Hour Yoga Teacher Training?" lead="Eighteen days of intensity, immersion and transformation, covering every hour and topic Yoga Alliance requires for your RYT200 certificate." />

      <section className="lcs-sec" aria-labelledby="what-title">
        <Head id="what-title" title="18 Days, 200 Hours" lead={<p>{PROGRAM_200H[2]}</p>} />
        <div className="lcs-wrap lcs-split lcs-split--wide">
          <Paragraphs items={[PROGRAM_200H[0], PROGRAM_200H[1], PROGRAM_200H[3], PROGRAM_200H[4]]} className="lcs-t6" />
          <Frame src="/img/shambala/certificate.webp" alt="A La Casa Shambala RYT200 certificate" className="lcs-in-frame aspect-[4/5]" position="50% 30%" />
        </div>
      </section>

      <section className="lcs-sec lcs-sec--night" aria-labelledby="inclusions-title">
        <div className="lcs-wrap lcs-split">
          <div className="grid content-start gap-6">
            <h2 id="inclusions-title" className="lcs-t3">
              Inclusions
            </h2>
            <p className="lcs-t6 text-[var(--c7)]">Everything you need for eighteen days of practice, study and community.</p>
            <div>
              <Btn href={`${BASE}/contact`} light>
                Request info
              </Btn>
            </div>
          </div>
          <BulletList items={INCLUSIONS_200H} />
        </div>
      </section>

      <section className="lcs-sec" aria-labelledby="paradise-title">
        <Head id="paradise-title" title="Choose Your Paradise For Your 200hr YTTC" lead={<p>Six venues, one curriculum. Each location page has its dates, rooms, food and travel notes.</p>} />
        <div className="lcs-wrap lcs-grid-3">
          {SHAMBALA_LOCATIONS.map((l) => (
            <Link key={l.slug} href={`${BASE}/locations/${l.slug}`} className="grid gap-3 lcs-in">
              <Frame src={l.card} alt={l.place} className="aspect-[4/3]" sizes="(min-width: 1024px) 33vw, 100vw" />
              <p className="lcs-t4">{l.place}</p>
              <p className="lcs-muted text-[14.5px]">
                {l.venue} · from {formatMoney(fromPrice(l), l.currency)} · Venue details →
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section className="lcs-sec lcs-sec--white" aria-labelledby="schedule-title">
        <div className="lcs-wrap lcs-split">
          <div className="grid content-start gap-5">
            <h2 id="schedule-title" className="lcs-t3">
              Example Daily Schedule
            </h2>
            <p className="lcs-muted">This schedule is just a template and might have variations. It may start 30 minutes earlier or later depending on the time of year and may include special classes and workshops.</p>
            <div className="lcs-surface !bg-[var(--c1)] grid gap-2">
              <p className="lcs-t4">TripAdvisor Travelers’ Choice Award</p>
              <p className="lcs-muted text-[15px]">{TRIPADVISOR}</p>
            </div>
          </div>
          <ul className="lcs-table__items">
            {SCHEDULE_COURSE.map((s) => (
              <li key={s.time + s.what}>
                <span>{s.what}</span>
                <span>{s.time}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="lcs-sec lcs-sec--rose" aria-labelledby="yoga-is">
        <div className="lcs-wrap grid justify-items-center gap-8 text-center">
          <h2 id="yoga-is" className="lcs-t3 max-w-[18ch]">
            {YOGA_IS}
          </h2>
          <blockquote className="lcs-glass max-w-[760px] text-left">
            <p className="text-[16px] leading-[1.6]">{WRITTEN_TESTIMONIALS[2].text[0]}</p>
            <p className="lcs-t5 mt-3">{WRITTEN_TESTIMONIALS[2].name}</p>
          </blockquote>
          <Btn2 href={`${BASE}/testimonials`}>Testimonials</Btn2>
        </div>
      </section>

      <section className="lcs-sec" aria-labelledby="curr-title">
        <Head id="curr-title" title="Our Curriculum Covers" lead={<p>The areas and topics required by international Yoga Alliance: philosophy, anatomy, teaching methodology, asana clinic, kriyas, mantras and asanas.</p>} />
        <div className="lcs-wrap lcs-grid-3">
          {CURRICULUM_200H.map((b) => (
            <div key={b.title} className="lcs-surface grid content-start gap-3 lcs-in">
              <p className="lcs-t4">{b.title}</p>
              <ul className="lcs-muted grid gap-1.5 text-[15px]">
                {b.items.map((i) => (
                  <li key={i} className="flex gap-2">
                    <Icon name="arrowRight" className="mt-1 size-4 flex-none text-[var(--c5)]" />
                    {i}
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="lcs-surface !bg-[var(--c2)] grid content-between gap-6 text-white">
            <p className="lcs-t4">Ready to choose a date?</p>
            <div className="flex flex-wrap gap-3">
              <Btn href={`${BASE}/locations`} light>
                See locations
              </Btn>
              <a className="lcs-link self-center" href={`mailto:${SHAMBALA.email}`}>
                Request info
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
