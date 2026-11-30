import type { Metadata } from "next";
import { AllDatesTable } from "@/components/layouts/shambala/dates-list";
import { MoonCalendar } from "@/components/layouts/shambala/moon-calendar";
import { Head } from "@/components/layouts/shambala/ui";
import { FAQS } from "@/lib/layouts/shambala";

export const metadata: Metadata = {
  title: "Dates & Rates",
  description: "Every upcoming 200-hour yoga teacher training at La Casa Shambala, on a moon calendar you can filter by location.",
};

export default function DatesPage() {
  return (
    <>
      <section className="lcs-sec lcs-night !pt-[clamp(150px,18vw,220px)]" aria-labelledby="dates-title">
        <div className="lcs-stars" aria-hidden />
        <Head
          id="dates-title"
          kicker="Dates & Rates"
          title="Select Your Yoga Teacher Training Course"
          lead={<p>Upcoming 200-Hour Yoga Teacher Training courses. Explore our upcoming trainings and take the first step toward personal transformation: change the location and the calendar moves to its next course.</p>}
        />
        <div className="lcs-wrap">
          <MoonCalendar />
        </div>
      </section>

      <section className="lcs-sec" aria-labelledby="all-dates-title">
        <Head id="all-dates-title" title="Upcoming 200-Hour Courses" lead={<p>Prices shown are the lowest package at each venue; rooms and seasons are on each location page and in the booking form.</p>} />
        <div className="lcs-wrap">
          <AllDatesTable />
        </div>
      </section>

      <section className="lcs-sec lcs-sec--white" aria-labelledby="dates-faq">
        <div className="lcs-wrap lcs-faq">
          <h2 id="dates-faq" className="lcs-t3">
            Frequently Asked Questions
          </h2>
          <div>
            {FAQS.slice(0, 3).map((f) => (
              <details key={f.q} className="lcs-faq__item" open>
                <summary>
                  <span className="lcs-t4">{f.q}</span>
                  <span className="lcs-faq__sign" aria-hidden />
                </summary>
                <div className="lcs-faq__answer">
                  {f.a.map((p) => (
                    <p key={p.slice(0, 40)}>{p}</p>
                  ))}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
