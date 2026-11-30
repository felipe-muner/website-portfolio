import type { Metadata } from "next";
import Image from "next/image";
import { Btn, Head, PageHero } from "@/components/layouts/shambala/ui";
import { BASE, WRITTEN_TESTIMONIALS } from "@/lib/layouts/shambala";
import { ANAGA_TESTIMONIALS, SHAMBALA_LOCATIONS } from "@/lib/layouts/shambala-locations";

export const metadata: Metadata = {
  title: "Testimonials",
  description: "Video and written testimonials from La Casa Shambala yoga teacher training graduates.",
};

const ORDER = ["la-finca", "koh-phangan", "cadiz", "monchique", "arafo"] as const;

export default function TestimonialsPage() {
  const groups = [
    ...ORDER.map((slug) => {
      const loc = SHAMBALA_LOCATIONS.find((l) => l.slug === slug);
      return loc ? { title: `${loc.place} | Testimonials`, slug, videos: loc.testimonials } : null;
    }).filter((g) => g !== null),
    { title: "Anaga, Tenerife, Spain | Testimonials", slug: null, videos: ANAGA_TESTIMONIALS },
  ];

  return (
    <>
      <PageHero image="/img/shambala/kp/join.webp" kicker="Our community" title="Some Of Our Beloved Students" lead="More than 4000 students since 2017, more than 200 five-star reviews, and a TripAdvisor Travelers’ Choice award." />

      {groups.map((g, gi) => (
        <section key={g.title} className={`lcs-sec ${gi % 2 ? "lcs-sec--white" : ""} !py-[clamp(64px,8vw,120px)]`} aria-label={g.title}>
          <div className="lcs-wrap mb-8 flex flex-wrap items-end justify-between gap-4">
            <h2 className="lcs-t3 !text-[clamp(32px,4vw,56px)]">{g.title}</h2>
            {g.slug && <Btn href={`${BASE}/locations/${g.slug}#book`}>Book now</Btn>}
          </div>
          <div className="lcs-wrap lcs-videos">
            {g.videos.map((src, i) => (
              <div key={`${src}-${i}`} className="lcs-video">
                <video src={src} controls preload="metadata" playsInline aria-label={`${g.title} ${i + 1}`} />
              </div>
            ))}
          </div>
        </section>
      ))}

      <section className="lcs-sec !py-[var(--s2)]" aria-labelledby="written-title">
        <div className="lcs-notes mx-auto max-w-[calc(1320px+2*var(--s2))]">
          <Image src="/img/shambala/gallery/kp-6.webp" alt="" fill sizes="100vw" />
          <Head id="written-title" title="What People Say!" />
          <ul className="lcs-notes__list">
            {WRITTEN_TESTIMONIALS.map((t) => (
              <li key={t.name} className="lcs-note lcs-glass">
                <blockquote className="grid gap-3">
                  {t.text.map((p) => (
                    <p key={p.slice(0, 30)}>{p}</p>
                  ))}
                </blockquote>
                <p className="lcs-t5">{t.name}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
