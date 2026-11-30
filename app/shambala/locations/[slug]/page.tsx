import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { DatesList } from "@/components/layouts/shambala/dates-list";
import { BookingForm } from "@/components/layouts/shambala/forms";
import { LocationNextCard } from "@/components/layouts/shambala/hero";
import { Icon } from "@/components/layouts/shambala/icons";
import { MoonCalendar } from "@/components/layouts/shambala/moon-calendar";
import { Btn, Btn2, BulletList, Frame, Head, PageHero, Paragraphs } from "@/components/layouts/shambala/ui";
import { BASE, BOOKING_NOTE, SCHEDULE_COURSE, SHAMBALA } from "@/lib/layouts/shambala";
import { PETS_NOTE, SHAMBALA_LOCATIONS, formatMoney, locationBySlug } from "@/lib/layouts/shambala-locations";
import type { LocationSlug } from "@/lib/layouts/shambala-locations";
import { teachersFor } from "@/lib/layouts/shambala-teachers";

const TEACHER_KEYS: Record<LocationSlug, string[]> = {
  "koh-phangan": ["Koh Phangan"],
  monchique: ["Monchique"],
  cadiz: ["Cádiz"],
  ibiza: ["Ibiza"],
  arafo: ["Arafo", "Tenerife, Spain"],
  "la-finca": ["La Finca"],
};

export function generateStaticParams() {
  return SHAMBALA_LOCATIONS.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const loc = locationBySlug(slug);
  if (!loc) return {};
  return {
    title: `200h Yoga Teacher Training in ${loc.place}`,
    description: `${loc.venue}: 18-day RYT200 Hatha & Vinyasa training in ${loc.place}. Dates, rooms and prices, food, travel and booking.`,
  };
}

export default async function LocationPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const loc = locationBySlug(slug);
  if (!loc) notFound();
  const teachers = teachersFor(TEACHER_KEYS[loc.slug]);

  return (
    <>
      <PageHero image={loc.hero} kicker={`${loc.region} · ${loc.country}`} title={loc.name} lead={loc.tagline ?? `${loc.greeting ? `${loc.greeting} ` : ""}${loc.expect.paragraphs[0]}`}>
        <LocationNextCard slug={loc.slug} />
      </PageHero>

      {/* What to expect */}
      <section className="lcs-sec" aria-labelledby="expect-title">
        <Head id="expect-title" kicker={loc.venue} title={loc.expect.title} lead={<p>{loc.expect.paragraphs[loc.expect.paragraphs.length - 1]}</p>} />
        <div className="lcs-wrap lcs-split">
          <Paragraphs items={loc.expect.paragraphs.slice(0, -1)} className="lcs-t6 lcs-in" />
          <div className="grid gap-4">
            <Frame src={loc.gallery[0]} alt={`${loc.venue}`} className="lcs-in-frame aspect-[4/3]" />
            <div className="flex flex-wrap gap-3">
              <Btn href="#book">Book now</Btn>
              <Btn2 href={`${BASE}/contact?location=${encodeURIComponent(loc.place)}`}>Request info</Btn2>
            </div>
          </div>
        </div>
      </section>

      {/* Dates on the moon */}
      <section id="dates" className="lcs-sec lcs-night" aria-labelledby="dates-title">
        <div className="lcs-stars" aria-hidden />
        <Head id="dates-title" kicker="Dates · 200h YTTC" title="Your Moon In The Shala" lead={<p>Every training in {loc.name}, on the night sky it happens under. Pick a date to see the moon over all eighteen days.</p>} />
        <div className="lcs-wrap">
          <MoonCalendar lock={loc.slug} />
        </div>
      </section>
      <section className="lcs-sec lcs-sec--tight" aria-label="All course dates">
        <div className="lcs-wrap lcs-split">
          <div className="grid content-start gap-4">
            <h2 className="lcs-t3">Course Dates</h2>
            <p className="lcs-muted">The first day listed is arrival day; the last is departure and graduation day.</p>
          </div>
          <DatesList slug={loc.slug} />
        </div>
      </section>

      {/* Program */}
      <section className="lcs-sec lcs-sec--white" aria-labelledby="program-title">
        <Head id="program-title" title="Program Details" lead={<p>Traditional Hatha, modern Vinyasa, Ayurveda and anatomy. Certified in Hatha and Vinyasa, with a taste of Yin and restorative yoga every day.</p>} />
        <div className="lcs-wrap lcs-split lcs-split--wide">
          <Paragraphs items={loc.program} />
          {loc.freeCall ? (
            <div className="lcs-surface grid content-start gap-4 !bg-[var(--c1)]">
              <p className="lcs-t4">Book a free call</p>
              <p className="lcs-muted text-[15px]">{loc.freeCall}</p>
              <Btn href={`${BASE}/contact?location=${encodeURIComponent(loc.place)}`}>Book a free call</Btn>
            </div>
          ) : (
            <Frame src={loc.gallery[1]} alt="" className="aspect-[4/5]" />
          )}
        </div>
      </section>

      {/* Venue */}
      <section className="lcs-sec" aria-labelledby="venue-title">
        <Head id="venue-title" kicker="Venue details" title={loc.venueDetails.title} lead={<p>{loc.venueDetails.paragraphs[0]}</p>} />
        <div className="lcs-wrap">
          <div className="lcs-mosaic">
            {loc.gallery.map((src) => (
              <Frame key={src} src={src} alt={`${loc.venue}`} sizes="(min-width: 1024px) 50vw, 100vw" />
            ))}
          </div>
          <div className="lcs-split mt-10">
            <Paragraphs items={loc.venueDetails.paragraphs.slice(1)} />
            <div className="grid content-start gap-4">
              {loc.venueDetails.address && (
                <p className="lcs-badge text-[15px]">
                  <Icon name="pin" /> Exact location: {loc.venueDetails.address}
                </p>
              )}
              {loc.venueDetails.phone && (
                <p className="lcs-badge text-[15px]">
                  <Icon name="phone" /> {loc.venueDetails.phone}
                </p>
              )}
              {loc.venueDetails.mapUrl && (
                <a className="lcs-link self-start" href={loc.venueDetails.mapUrl} target="_blank" rel="noreferrer">
                  Open in Google Maps
                </a>
              )}
              <div>
                <Btn href="#book">Book now</Btn>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Accommodation & packages */}
      <section className="lcs-sec lcs-sec--white" aria-labelledby="rooms-title">
        <Head id="rooms-title" kicker="Accommodation details" title="Where You Will Sleep" lead={<Paragraphs items={loc.accommodation.paragraphs} />} />
        {loc.accommodation.rooms && (
          <div className="lcs-wrap lcs-grid-3 mb-[clamp(40px,6vw,80px)]">
            {loc.accommodation.rooms.map((r) => (
              <div key={r.title} className="lcs-surface !bg-[var(--c1)] grid content-start gap-2">
                <p className="lcs-t4">{r.title}</p>
                <p className="lcs-muted text-[15px]">{r.body}</p>
              </div>
            ))}
          </div>
        )}
        <div className="lcs-wrap mb-8 flex flex-wrap items-end justify-between gap-4">
          <h3 className="lcs-t4">Accommodation / package options</h3>
          <p className="lcs-muted max-w-[620px] text-[15px]">{loc.packagesNote}</p>
        </div>
        <div className="lcs-wrap lcs-rooms">
          {loc.packages.map((p) => (
            <article key={p.name} className="lcs-room lcs-in">
              <Frame src={p.image} alt={p.name} sizes="(min-width: 1024px) 33vw, 100vw" />
              <h4 className="lcs-t4">{p.name}</h4>
              <div className="lcs-room__prices">
                {p.prices.map((x) => (
                  <span key={x.label}>
                    <strong>{formatMoney(x.amount, loc.currency)}</strong> <span className="lcs-muted text-[13.5px]">{x.label}</span>
                  </span>
                ))}
              </div>
              <p className="lcs-muted text-[14.5px]">
                {p.basis}
                {p.detail ? ` · ${p.detail}` : ""}
              </p>
              <Link href={`?package=${encodeURIComponent(p.name)}#book`} className="lcs-link self-start text-[14.5px]">
                Book this room
              </Link>
            </article>
          ))}
        </div>
        {loc.packageExtras && (
          <div className="lcs-wrap mt-8">
            {loc.packageExtras.map((x) => (
              <p key={x} className="lcs-note-band text-[15px]">
                {x}
              </p>
            ))}
          </div>
        )}
      </section>

      {/* Food */}
      <section className="lcs-sec" aria-labelledby="food-title">
        <Head id="food-title" title={loc.food.title} lead={<p>{loc.food.paragraphs[0]}</p>} />
        <div className="lcs-wrap lcs-split">
          <Frame src="/img/shambala/food.webp" alt="Plant-based meals at La Casa Shambala" className="lcs-in-frame aspect-[4/5]" />
          <div className="grid content-start gap-8">
            <Paragraphs items={loc.food.paragraphs.slice(1)} />
            <blockquote className="lcs-surface">
              <p className="lcs-t4">“{loc.food.quote.text}”</p>
              <p className="lcs-t5 lcs-muted mt-2">— {loc.food.quote.author}</p>
            </blockquote>
          </div>
        </div>
      </section>

      {/* Included, schedule, not included */}
      <section className="lcs-sec lcs-sec--night" aria-labelledby="included-title">
        <div className="lcs-wrap lcs-split">
          <div>
            <h2 id="included-title" className="lcs-t3 mb-8">
              What’s Included
            </h2>
            <BulletList items={loc.inclusions} />
            <div className="mt-8 grid gap-2">
              <p className="lcs-t4">What’s not included</p>
              <p className="text-[var(--c7)]">{loc.notIncluded}</p>
            </div>
          </div>
          <div className="lcs-glass lcs-glass--dark grid content-start gap-4">
            <p className="lcs-t4">Daily schedule</p>
            <p className="text-[14.5px] text-[var(--c7)]">{loc.scheduleNote}</p>
            <ul className="lcs-table__items">
              {SCHEDULE_COURSE.map((s) => (
                <li key={s.time + s.what} style={{ borderColor: "color-mix(in srgb, white 16%, transparent)" }}>
                  <span>{s.what}</span>
                  <span>{s.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Location info + getting there */}
      <section className="lcs-sec" aria-labelledby="area-title">
        <Head id="area-title" kicker="Location info" title="About The Area" lead={<p>{loc.area[0]}</p>} />
        <div className="lcs-wrap">
          <Paragraphs items={loc.area.slice(1)} className="mb-[clamp(40px,6vw,80px)] max-w-[860px]" />
          <div className="lcs-arrival">
            <Frame src={loc.join} alt="" className="lcs-in-frame" />
            <div className="grid content-start gap-4">
              <h3 className="lcs-t3 !text-[clamp(34px,4vw,56px)]">How To Get There</h3>
              {loc.travel.intro.map((p) => (
                <p key={p} className="lcs-muted">
                  {p}
                </p>
              ))}
              <ol>
                {loc.travel.legs.map((leg, i) => (
                  <li key={leg.title} className="lcs-leg">
                    <span className="lcs-leg__step">{i + 1}</span>
                    <strong className="font-semibold">{leg.title}</strong>
                    <div className="grid gap-1">
                      {leg.lines.map((l) => (
                        <p key={l}>{l}</p>
                      ))}
                    </div>
                  </li>
                ))}
              </ol>
              {loc.travel.outro.map((p) => (
                <p key={p} className="lcs-note-band text-[15px]">
                  {p}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      {loc.testimonials.length > 0 && (
        <section className="lcs-sec lcs-sec--white" aria-labelledby="videos-title">
          <Head
            id="videos-title"
            title={`${loc.name} Testimonials`}
            lead={
              <>
                <p>In their own words, filmed at {loc.venue}.</p>
                <a className="lcs-link mt-4 inline-block" href={SHAMBALA.social.instagram} target="_blank" rel="noreferrer">
                  Join our community on Instagram
                </a>
              </>
            }
          />
          <div className="lcs-wrap lcs-videos">
            {loc.testimonials.map((src, i) => (
              <div key={`${src}-${i}`} className="lcs-video">
                <video src={src} controls preload="metadata" playsInline aria-label={`${loc.name} student testimonial ${i + 1}`} />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Useful info */}
      {(loc.useful.length > 0 || loc.restaurants || loc.petsNote) && (
        <section className="lcs-sec" aria-labelledby="useful-title">
          <div className="lcs-wrap lcs-faq">
            <div className="grid content-start gap-6">
              <h2 id="useful-title" className="lcs-t3">
                {loc.usefulTitle}
              </h2>
              {loc.petsNote && <p className="lcs-surface lcs-muted text-[15px]">Note: {PETS_NOTE}</p>}
            </div>
            <div className="grid gap-10">
              {loc.useful.length > 0 && <BulletList items={loc.useful} />}
              {loc.restaurants && (
                <div>
                  <h3 className="lcs-t4 mb-4">Popular restaurants and cafés close to La Casa Shambala</h3>
                  <BulletList items={loc.restaurants} />
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Teachers here */}
      {teachers.length > 0 && (
        <section className="lcs-sec lcs-sec--white" aria-labelledby="loc-teachers-title">
          <Head id="loc-teachers-title" title={`Teaching In ${loc.name}`} lead={<p>Teachers whose teaching locations include {loc.name}.</p>} />
          <div className="lcs-wrap lcs-hosts">
            {teachers.slice(0, 8).map((t) => (
              <Link key={t.slug} href={`${BASE}/teachers#${t.slug}`} className="lcs-host">
                <div className="lcs-host__photo">
                  <Image src={t.photo} alt={t.name} fill sizes="(min-width: 1024px) 25vw, 50vw" />
                </div>
                <p className="lcs-t4">{t.name}</p>
                <p className="lcs-t5">{t.credentials[0]}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Join + booking form */}
      <section id="book" className="lcs-sec lcs-contact scroll-mt-24" aria-labelledby="book-title">
        <div className="lcs-wrap lcs-contact__inner">
          <div className="grid content-start gap-5">
            <h2 id="book-title" className="lcs-t2 lcs-contact__title">
              {loc.joinTitle}
            </h2>
            <p className="lcs-t6">{loc.joinText}</p>
            <div className="lcs-prose text-[15px]">
              {BOOKING_NOTE.map((p) => (
                <p key={p.slice(0, 30)}>{p}</p>
              ))}
            </div>
          </div>
          <Suspense fallback={<div className="lcs-surface min-h-[600px]" />}>
            <BookingForm slug={loc.slug} />
          </Suspense>
        </div>
      </section>
    </>
  );
}
