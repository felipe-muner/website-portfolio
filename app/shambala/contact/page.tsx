import type { Metadata } from "next";
import { InquiryForm } from "@/components/layouts/shambala/forms";
import { Icon } from "@/components/layouts/shambala/icons";
import { PageHero } from "@/components/layouts/shambala/ui";
import { INQUIRY_LOCATIONS, SHAMBALA, TRIPADVISOR } from "@/lib/layouts/shambala";

export const metadata: Metadata = {
  title: "Inquiries",
  description: "Request info about La Casa Shambala courses, locations, prices and packages, or ask one of our teachers.",
};

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ location?: string }> }) {
  const { location } = await searchParams;
  const wanted = INQUIRY_LOCATIONS.find((l) => location && (l === location || l.replace("Cadiz", "Cádiz") === location || location.startsWith(l.split(",")[0])));
  return (
    <>
      <PageHero image="/img/shambala/gallery/cd-1.webp" kicker="Inquiries" title="Thanks For Your Interest" lead="Request info about courses, locations, prices, packages or ask directly to one of our teachers." />
      <section className="lcs-sec lcs-contact" aria-labelledby="contact-title">
        <div className="lcs-wrap lcs-contact__inner">
          <div className="grid content-start gap-6">
            <h2 id="contact-title" className="lcs-t3">
              Have Any Questions?
            </h2>
            <p className="lcs-t6">Please fill out our form and someone from our team will be in touch. We’d love to hear from you.</p>
            <a className="lcs-surface flex items-center gap-4" href={`mailto:${SHAMBALA.email}`}>
              <span className="lcs-icon">
                <Icon name="mail" />
              </span>
              <span>
                <span className="lcs-t5 lcs-muted block">Email · send us an email</span>
                <span className="lcs-t4">{SHAMBALA.email}</span>
              </span>
            </a>
            <a className="lcs-surface flex items-center gap-4" href={SHAMBALA.whatsapp} target="_blank" rel="noreferrer">
              <span className="lcs-icon">
                <Icon name="phone" />
              </span>
              <span>
                <span className="lcs-t5 lcs-muted block">Phone &amp; WhatsApp</span>
                <span className="lcs-t4">{SHAMBALA.phone}</span>
              </span>
            </a>
            <div className="lcs-surface grid gap-2">
              <p className="lcs-t4">TripAdvisor Travelers’ Choice Award</p>
              <p className="lcs-muted text-[15px]">{TRIPADVISOR}</p>
            </div>
          </div>
          <div className="grid content-start gap-4">
            <p className="lcs-t4">Inquiries form</p>
            <InquiryForm defaultLocation={wanted ?? ""} />
          </div>
        </div>
      </section>
    </>
  );
}
