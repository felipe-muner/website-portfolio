import type { Metadata } from "next";
import Image from "next/image";
import { Head, PageHero } from "@/components/layouts/shambala/ui";
import { TEACHERS_INTRO } from "@/lib/layouts/shambala";
import { SHAMBALA_TEACHERS } from "@/lib/layouts/shambala-teachers";

export const metadata: Metadata = {
  title: "Teachers",
  description: "Meet the 28 yoga teachers and teacher trainers of La Casa Shambala.",
};

export default function TeachersPage() {
  return (
    <>
      <PageHero image="/img/shambala/teachers/hero.webp" kicker="La Casa Shambala" title="Meet Our Yoga Teachers" lead={TEACHERS_INTRO[0]} position="50% 30%" />

      <section className="lcs-sec" aria-labelledby="teachers-title">
        <Head id="teachers-title" title="Guides On A Path Of Transformation" lead={<p>{TEACHERS_INTRO[1]}</p>} />
        <div className="lcs-wrap grid gap-[clamp(48px,7vw,96px)]">
          {SHAMBALA_TEACHERS.map((t, i) => (
            <article key={t.slug} id={t.slug} className="grid scroll-mt-28 items-start gap-[clamp(24px,4vw,64px)] md:grid-cols-[minmax(0,.7fr)_minmax(0,1.3fr)]">
              <div className={`lcs-host ${i % 2 ? "md:order-2" : ""}`}>
                <div className="lcs-host__photo !aspect-[4/5] max-w-[420px]">
                  <Image src={t.photo} alt={t.name} fill sizes="(min-width: 768px) 33vw, 100vw" />
                </div>
              </div>
              <div className="grid gap-5 lcs-in">
                <div>
                  <p className="lcs-t5 lcs-muted">La Casa Shambala Yoga Teacher</p>
                  <h3 className="lcs-t3 !text-[clamp(36px,4.6vw,64px)]">{t.name}</h3>
                </div>
                <ul className="flex flex-wrap gap-2">
                  {t.credentials.map((c) => (
                    <li key={c} className="lcs-chip !font-medium">
                      {c}
                    </li>
                  ))}
                </ul>
                <div className="lcs-prose">
                  {t.bio.map((p) => (
                    <p key={p.slice(0, 40)}>{p}</p>
                  ))}
                </div>
                <dl className="grid gap-x-10 gap-y-3 text-[15px] sm:grid-cols-3">
                  <div>
                    <dt className="lcs-t5 lcs-muted">Teaching locations</dt>
                    <dd>{t.locations}</dd>
                  </div>
                  {t.languages && (
                    <div>
                      <dt className="lcs-t5 lcs-muted">Languages</dt>
                      <dd>{t.languages}</dd>
                    </div>
                  )}
                  {t.instagram && (
                    <div>
                      <dt className="lcs-t5 lcs-muted">Contact</dt>
                      <dd>
                        <a className="lcs-link" href={`https://www.instagram.com/${t.instagram}`} target="_blank" rel="noreferrer">
                          @{t.instagram}
                        </a>
                      </dd>
                    </div>
                  )}
                </dl>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="lcs-sec lcs-sec--night" aria-label="Quote">
        <div className="lcs-wrap grid justify-items-center gap-5 text-center">
          <blockquote className="lcs-t3 max-w-[20ch]">“Everything you’ve ever wanted is sitting on the other side of fear.”</blockquote>
          <p className="lcs-kicker text-[var(--c7)]">George Addair</p>
        </div>
      </section>
    </>
  );
}
