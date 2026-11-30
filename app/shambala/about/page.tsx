import type { Metadata } from "next";
import { Btn, Frame, Head, PageHero, Paragraphs } from "@/components/layouts/shambala/ui";
import { ABOUT, BASE, PLEDGE } from "@/lib/layouts/shambala";

export const metadata: Metadata = {
  title: "About Us",
  description: "La Casa Shambala: a community created in 2016 on Koh Phangan that grew into a worldwide, non-dogmatic yoga school.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero image="/img/shambala/about/community.webp" kicker="About us" title={ABOUT.title} lead={ABOUT.paragraphs[0]} />

      <section className="lcs-sec" aria-labelledby="story-title">
        <Head id="story-title" title="We Are A Mandala" lead={<p>{ABOUT.paragraphs[3]}</p>} />
        <div className="lcs-wrap lcs-split">
          <Frame src="/img/shambala/about/founder.webp" alt="La Casa Shambala in Koh Phangan" className="lcs-in-frame aspect-[4/5]" />
          <Paragraphs items={[ABOUT.paragraphs[1], ABOUT.paragraphs[2], ABOUT.paragraphs[4], ABOUT.paragraphs[5]]} className="lcs-t6" />
        </div>
      </section>

      <section className="lcs-sec lcs-sec--night" aria-labelledby="community-title">
        <div className="lcs-wrap lcs-pledge">
          <div className="lcs-pledge__head">
            <h2 id="community-title" className="lcs-t3">
              {ABOUT.communityTitle}
            </h2>
            <p className="lcs-t6">{ABOUT.community[0]}</p>
            <div>
              <Btn href={`${BASE}/contact`} light>
                Request info
              </Btn>
            </div>
          </div>
          <div className="grid gap-10">
            <div className="grid gap-5 text-[var(--c7)]">
              {ABOUT.community.slice(1).map((p) => (
                <p key={p.slice(0, 30)} className="lcs-t6">
                  {p}
                </p>
              ))}
            </div>
            <ol>
              {PLEDGE.map((p) => (
                <li key={p.line} className="lcs-pledge__rule">
                  <p className="lcs-pledge__line">{p.line}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="lcs-sec" aria-label="Photos">
        <div className="lcs-wrap lcs-grid-2">
          <Frame src="/img/shambala/about/illusions.webp" alt="" className="lcs-in-frame aspect-[4/3]" />
          <Frame src="/img/shambala/about/wallpaper.webp" alt="" className="lcs-in-frame aspect-[4/3]" />
        </div>
      </section>
    </>
  );
}
