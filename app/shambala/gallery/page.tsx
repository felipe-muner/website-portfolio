import type { Metadata } from "next";
import { Frame, PageHero } from "@/components/layouts/shambala/ui";
import { GALLERY_GROUPS } from "@/lib/layouts/shambala";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Photos from La Casa Shambala yoga teacher trainings in Tenerife, Thailand, Ibiza, Alicante, Cádiz and Monchique.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHero image="/img/shambala/gallery/lf-1.webp" kicker="Gallery" title="Moments From The Shala" lead="Eighteen days of practice, study, food and friendship, across every home La Casa Shambala has trained in." />
      {GALLERY_GROUPS.map((g, i) => (
        <section key={g.title} className={`lcs-sec ${i % 2 ? "lcs-sec--white" : ""} !py-[clamp(64px,8vw,120px)]`} aria-label={g.title}>
          <div className="lcs-wrap">
            <h2 className="lcs-t3 mb-8 !text-[clamp(32px,4vw,56px)]">{g.title}</h2>
            <div className="lcs-mosaic">
              {g.photos.map((src) => (
                <Frame key={src} src={src} alt={`La Casa Shambala, ${g.title}`} sizes="(min-width: 1024px) 50vw, 100vw" />
              ))}
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
