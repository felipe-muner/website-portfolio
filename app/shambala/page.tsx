import Image from "next/image";
import Link from "next/link";
import { InquiryForm, SubscribeForm } from "@/components/layouts/shambala/forms";
import { HeroFinder, HeroNextCard, LeadRotator, TonightSeal } from "@/components/layouts/shambala/hero";
import { Icon } from "@/components/layouts/shambala/icons";
import { MoonCalendar } from "@/components/layouts/shambala/moon-calendar";
import { Btn, Btn2, Frame, Head } from "@/components/layouts/shambala/ui";
import {
  BASE,
  CURRICULUM,
  COURSE_LENGTH,
  DAY_LIGHTS,
  FAQS,
  GUIDE,
  INCLUSIONS_200H,
  NEWSLETTER,
  PLEDGE,
  PROGRAM_INTRO,
  QUOTE_RAMANA,
  SCHEDULE_FOOTNOTE,
  SCHEDULE_HOME,
  SHAMBALA,
  SPECIAL,
  STATS,
  TRIPADVISOR,
  WEBINAR,
  WRITTEN_TESTIMONIALS,
} from "@/lib/layouts/shambala";
import { SHAMBALA_LOCATIONS, formatMoney, fromPrice } from "@/lib/layouts/shambala-locations";
import { SHAMBALA_TEACHERS } from "@/lib/layouts/shambala-teachers";

const FEATURED_TEACHERS = ["irene-sanchez", "andres-meza", "maite-mendez", "yamuna-devi", "elena-gomez", "martina-vonkomerova", "mariana", "veronica-tardani-coco"];

export default function ShambalaHome() {
  return (
    <>
      <Opening />
      <Program />
      <Locations />
      <Calendar />
      <Day />
      <Curriculum />
      <Pledge />
      <Teachers />
      <Notes />
      <Webinar />
      <Faq />
      <Contact />
    </>
  );
}

function Opening() {
  return (
    <section className="lcs-op" aria-labelledby="opening-title">
      <div className="lcs-op__stage">
        <div className="lcs-op__rim" />
        <div className="lcs-op__window">
          <div className="lcs-op__media absolute inset-0">
            <div className="lcs-op__drift">
              <Image src="/img/shambala/home/hero.webp" alt="Students greeting the sun on the rooftop terrace at La Finca, Tenerife" fill priority sizes="100vw" style={{ objectPosition: "50% 40%" }} />
            </div>
          </div>
          <div className="lcs-op__glow" />
          <div className="lcs-op__shade" />
          <div className="lcs-op__title-wrap">
            <h1 id="opening-title" className="lcs-op__title lcs-t2">
              Reconnect With Your Inner Self
            </h1>
          </div>
        </div>
        <div className="lcs-op__ui">
          <div className="lcs-op__search-wrap">
            <HeroFinder />
          </div>
          <div className="lcs-op__rail">
            <ul aria-label="Sections">
              <li>
                <a className="lcs-icon" href="#top" aria-current="true" aria-label="Top">
                  <Icon name="home" />
                </a>
              </li>
              <li>
                <a className="lcs-icon" href="#locations" aria-label="Locations">
                  <Icon name="pin" />
                </a>
              </li>
              <li>
                <a className="lcs-icon" href="#calendar" aria-label="Moon calendar">
                  <Icon name="moon" />
                </a>
              </li>
              <li>
                <a className="lcs-icon" href="#curriculum" aria-label="Curriculum">
                  <Icon name="grid" />
                </a>
              </li>
              <li>
                <a className="lcs-icon" href="#teachers" aria-label="Teachers">
                  <Icon name="users" />
                </a>
              </li>
              <li>
                <a className="lcs-icon" href="#faq" aria-label="Questions">
                  <Icon name="help" />
                </a>
              </li>
              <li>
                <a className="lcs-icon" href="#contact" aria-label="Request info">
                  <Icon name="chat" />
                </a>
              </li>
            </ul>
          </div>
          <LeadRotator />
          <div className="lcs-op__card-l lcs-surface">
            <p className="lcs-t4">Choose Your Paradise</p>
            <p className="lcs-muted text-[14px] leading-[1.55]">Over 50 courses a year, from jungle-hugged huts on a Thai island to homey farms on the hilltops.</p>
            <div className="lcs-op__count">
              <span className="lcs-op__figure">6</span>
              <p className="lcs-t5 grid">
                <span>homes in</span>
                <span>3 countries</span>
              </p>
              <ul className="lcs-op__thumbs" aria-hidden>
                {SHAMBALA_LOCATIONS.slice(0, 3).map((l) => (
                  <li key={l.slug}>
                    <Image src={l.card} alt="" width={46} height={46} />
                  </li>
                ))}
              </ul>
              <a href="#locations" className="lcs-icon" aria-label="See the locations">
                <Icon name="arrow" />
              </a>
            </div>
          </div>
          <HeroNextCard />
          <TonightSeal />
        </div>
      </div>

      <div className="lcs-op__night">
        <Image src="/img/shambala/about/community.webp" alt="" fill sizes="100vw" />
        <div className="lcs-op__night-copy">
          <p className="lcs-kicker text-[var(--c7)]">{QUOTE_RAMANA.author}</p>
          <blockquote className="lcs-t3">“{QUOTE_RAMANA.text}”</blockquote>
          <p className="lcs-t6 max-w-[620px] text-[var(--c7)]">
            Every training lasts eighteen days, a little more than half a turn of the moon. Pick a home below and watch it on the calendar.
          </p>
          <Btn href="#calendar" light>
            Find your moon
          </Btn>
        </div>
      </div>
    </section>
  );
}

function Program() {
  return (
    <section className="lcs-sec" aria-labelledby="program-title">
      <Head
        id="program-title"
        kicker="Yoga Teacher Training Program"
        title={
          <>
            More Than
            <br />A Yoga School
          </>
        }
        lead={<p>{PROGRAM_INTRO[0]}</p>}
      />
      <div className="lcs-wrap lcs-split">
        <Frame src="/img/shambala/home/become.webp" alt="Graduates holding their RYT200 certificates in Koh Phangan" className="lcs-in-frame aspect-[4/3]" />
        <div className="grid content-start gap-6 lcs-in">
          <p className="lcs-muted">{PROGRAM_INTRO[1]}</p>
          <h3 className="lcs-t4">What makes us special?</h3>
          <p className="lcs-muted">{SPECIAL}</p>
          <div className="flex flex-wrap gap-3">
            <Btn href={`${BASE}/200h`}>YTTC 200H</Btn>
            <Btn2 href="#contact">Request info</Btn2>
          </div>
        </div>
      </div>
      <div className="lcs-wrap mt-[clamp(48px,7vw,96px)]">
        <div className="lcs-stats">
          {STATS.map((s) => (
            <div key={s.label} className="lcs-stat lcs-in">
              <span className="lcs-t5 lcs-muted">{s.lead}</span>
              <span className="lcs-stat__value">{s.value}</span>
              <span className="lcs-t4">{s.label}</span>
            </div>
          ))}
        </div>
        <div className="lcs-surface mt-8 grid items-center gap-6 md:grid-cols-[auto_1fr_auto]">
          <a href={SHAMBALA.social.tripadvisor} target="_blank" rel="noreferrer" aria-label="TripAdvisor Travelers' Choice">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="https://static.tacdn.com/img2/travelers_choice/widgets/tchotel_2026_L.png" alt="TripAdvisor Travelers' Choice 2026" width={96} height={96} />
          </a>
          <div>
            <p className="lcs-t4">TripAdvisor Travelers’ Choice Award</p>
            <p className="lcs-muted mt-1 text-[15px]">{TRIPADVISOR}</p>
          </div>
          <Image src="/img/shambala/brand/rys200.webp" alt="Yoga Alliance Registered Yoga School RYS 200" width={88} height={88} className="rounded-full bg-[var(--c2)] p-1" />
        </div>
      </div>
    </section>
  );
}

function Locations() {
  return (
    <section id="locations" className="lcs-sec !pt-0" aria-labelledby="locations-title">
      <Head
        id="locations-title"
        title={
          <>
            Six Homes,
            <br />
            One Family
          </>
        }
        lead={<p>From tropical, jungle-hugged venues to homey farms on the hilltops. Every home has its own teachers, its own food and its own moon over the shala.</p>}
      />
      <div className="lcs-wrap lcs-ridges">
        {SHAMBALA_LOCATIONS.map((l) => (
          <article key={l.slug} className="lcs-ridge">
            <Frame src={l.card} alt={`${l.venue}, ${l.place}`} className="lcs-in-frame" sizes="(min-width: 1320px) 1320px, 100vw" />
            <div className="lcs-ridge__card lcs-glass">
              <p className="lcs-badge">
                <Icon name="pin" /> {l.venue} · {l.region}
              </p>
              <h3 className="lcs-ridge__name">{l.place}</h3>
              <p className="line-clamp-4">{l.blurb}</p>
              <div className="lcs-ridge__facts">
                <span className="lcs-badge">
                  <Icon name="calendar" /> {l.dates.length} dates
                </span>
                <span className="lcs-badge">
                  <Icon name="bed" /> from {formatMoney(fromPrice(l), l.currency)}
                </span>
                <Link href={`${BASE}/locations/${l.slug}`} className="lcs-link ml-auto text-[14px]">
                  Venue details
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Calendar() {
  return (
    <section id="calendar" className="lcs-sec lcs-night" aria-labelledby="calendar-title">
      <div className="lcs-stars" aria-hidden />
      <Head
        id="calendar-title"
        kicker="Moon calendar"
        title={
          <>
            Train By
            <br />
            The Moon
          </>
        }
        lead={<p>Choose a location and the calendar jumps to its next 200h training: arrival, graduation and every phase of the moon in between. Change the location to compare.</p>}
      />
      <div className="lcs-wrap">
        <MoonCalendar />
      </div>
    </section>
  );
}

function Day() {
  return (
    <section aria-labelledby="day-title">
      <div className="lcs-sec lcs-sec--rose !pb-[clamp(40px,6vw,72px)]">
        <Head
          id="day-title"
          title={
            <>
              One Day,
              <br />
              Five Lights
            </>
          }
          lead={<p>The 200h schedule from the first kriya to self-study. {COURSE_LENGTH}.</p>}
        />
      </div>
      {DAY_LIGHTS.map((m) => (
        <div key={m.name} className="lcs-moment" data-light={m.light}>
          <Frame src={m.photo} alt="" className="lcs-in-frame" />
          <div className="lcs-moment__copy lcs-in">
            <p className="lcs-t5">{m.time}</p>
            <h3 className="lcs-moment__name">{m.name}</h3>
            <ul>
              {m.items.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </div>
        </div>
      ))}
      <div className="lcs-sec lcs-sec--tight !pb-[clamp(40px,6vw,72px)]">
        <div className="lcs-wrap lcs-split">
          <div>
            <h3 className="lcs-t4">200h schedule</h3>
            <p className="lcs-muted mt-3 text-[15px]">{SCHEDULE_FOOTNOTE}</p>
          </div>
          <ul className="lcs-table__items">
            {SCHEDULE_HOME.map((s) => (
              <li key={s.time}>
                <span>{s.what}</span>
                <span>{s.time}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Curriculum() {
  return (
    <section id="curriculum" className="lcs-sec" aria-labelledby="curriculum-title">
      <Head
        id="curriculum-title"
        title={
          <>
            What You
            <br />
            Will Study
          </>
        }
        lead={<p>Two asana classes a day, the philosophy behind them, and everything you need to teach your own class with confidence.</p>}
      />
      <div className="lcs-wrap lcs-table">
        <Frame src="/img/shambala/home/curriculum.webp" alt="A teacher training class in the shala" className="lcs-in-frame" position="50% 60%" />
        <div className="lcs-table__box lcs-glass">
          <p className="lcs-t4">Our Curriculum Covers</p>
          <div className="lcs-table__cols">
          {CURRICULUM.map((b) => (
            <div key={b.title}>
              <p className="mb-1 text-[14px] font-semibold">{b.title}</p>
              <ul className="lcs-table__items">
                {b.items.map((i) => (
                  <li key={i}>
                    <span>{i}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          </div>
        </div>
        <div className="lcs-table__left lcs-surface">
          <p className="lcs-t4">Included</p>
          <ul className="lcs-muted grid gap-1 text-[14px]">
            {INCLUSIONS_200H.slice(0, 6).map((i) => (
              <li key={i}>· {i}</li>
            ))}
          </ul>
          <Link href={`${BASE}/200h`} className="lcs-link self-start text-[14px]">
            The full 200h program
          </Link>
        </div>
      </div>
    </section>
  );
}

function Pledge() {
  return (
    <section className="lcs-sec lcs-sec--night" aria-labelledby="pledge-title">
      <div className="lcs-wrap lcs-pledge">
        <div className="lcs-pledge__head">
          <h2 id="pledge-title" className="lcs-t3">
            Immerse
            <br />
            Yourself
          </h2>
          <p className="lcs-t6">La Casa Shambala is not only a Yoga School, but also a beautiful story we want you to be a part of.</p>
          <div>
            <Btn href="#contact" light>
              Request info
            </Btn>
          </div>
        </div>
        <ol>
          {PLEDGE.map((p) => (
            <li key={p.line} className="lcs-pledge__rule">
              <p className="lcs-pledge__line">{p.line}</p>
              <p className="lcs-pledge__note">{p.note}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Teachers() {
  const list = FEATURED_TEACHERS.map((s) => SHAMBALA_TEACHERS.find((t) => t.slug === s)).filter((t) => t !== undefined);
  return (
    <section id="teachers" className="lcs-sec lcs-sec--white" aria-labelledby="teachers-title">
      <Head
        id="teachers-title"
        title={
          <>
            Guides, Not
            <br />
            Instructors
          </>
        }
        lead={
          <>
            <p>More than 20 brothers and sisters managing, teaching and assisting courses in multiple locations. We honour every master, but the real master is you.</p>
            <div className="mt-6">
              <Btn2 href={`${BASE}/teachers`}>Meet all 28 teachers</Btn2>
            </div>
          </>
        }
      />
      <div className="lcs-wrap lcs-hosts">
        {list.map((t) => (
          <Link key={t.slug} href={`${BASE}/teachers#${t.slug}`} className="lcs-host lcs-in">
            <div className="lcs-host__photo">
              <Image src={t.photo} alt={t.name} fill sizes="(min-width: 1024px) 25vw, 50vw" />
            </div>
            <p className="lcs-t4">{t.name}</p>
            <p className="lcs-t5">
              {t.locations} · {t.credentials[0]}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}

function Notes() {
  return (
    <section className="lcs-sec !py-[var(--s2)]" aria-labelledby="notes-title">
      <div className="lcs-notes mx-auto max-w-[calc(1320px+2*var(--s2))]">
        <Image src="/img/shambala/kp/join.webp" alt="" fill sizes="100vw" />
        <div className="mb-[clamp(48px,6vw,88px)] grid max-w-[760px] gap-4">
          <h2 id="notes-title" className="lcs-t3">
            What People Say
          </h2>
          <p className="lcs-t6">Some of our beloved students’ testimonials. More than 4000 students since 2017 and more than 200 five-star reviews.</p>
          <div>
            <Btn href={`${BASE}/testimonials`} light>
              Watch video testimonials
            </Btn>
          </div>
        </div>
        <ul className="lcs-notes__list">
          {WRITTEN_TESTIMONIALS.map((t) => (
            <li key={t.name} className="lcs-note lcs-glass">
              <blockquote className="line-clamp-[9]">{t.text.join(" ")}</blockquote>
              <p className="lcs-t5">{t.name}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Webinar() {
  return (
    <section className="lcs-sec lcs-sec--blue" aria-labelledby="webinar-title">
      <div className="lcs-wrap lcs-split items-center">
        <div className="grid gap-5">
          <p className="lcs-kicker text-[var(--c7)]">Free live webinar · {WEBINAR.when}</p>
          <h2 id="webinar-title" className="lcs-t3">
            Thinking About A 200-Hour Training?
          </h2>
          <p className="lcs-t6 text-[var(--c7)]">{WEBINAR.teaser}</p>
          <div className="flex flex-wrap gap-3">
            <Btn href={`${BASE}/webinar`} light>
              Sign up for free
            </Btn>
            <Btn2 href={SHAMBALA.online.yin} external>
              50h Online Yin TTC
            </Btn2>
          </div>
        </div>
        <div className="grid gap-4">
          <div className="lcs-glass lcs-glass--dark grid gap-4">
            <p className="lcs-t4">{GUIDE.title}</p>
            <p className="text-[15px] text-[var(--c7)]">{GUIDE.body}</p>
            <SubscribeForm cta="Subscribe" done="Thank you! Your free YTTC Guide is on its way to your inbox." dark />
          </div>
          <div className="lcs-glass lcs-glass--dark grid gap-4">
            <p className="lcs-t4">{NEWSLETTER.title}</p>
            <p className="text-[15px] text-[var(--c7)]">{NEWSLETTER.body}</p>
            <SubscribeForm cta="Subscribe" done="Welcome to The Shambala Buzz! Your free gift is on its way." dark />
          </div>
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="lcs-sec" aria-labelledby="faq-title">
      <div className="lcs-wrap lcs-faq">
        <div className="grid content-start gap-8">
          <h2 id="faq-title" className="lcs-t3">
            Frequently Asked Questions
          </h2>
          <div className="grid grid-cols-[110px_1fr] items-center gap-5">
            <Frame src="/img/shambala/teachers/irene-sanchez.webp" alt="Irene Sánchez" className="aspect-[3/4] !rounded-[var(--r2)] !border-[5px]" sizes="120px" />
            <div>
              <p className="lcs-muted mb-2">Still unsure? Our team answers on WhatsApp and email, or book a free 20-minute call with one of our teachers.</p>
              <a className="lcs-link" href={SHAMBALA.phoneHref}>
                {SHAMBALA.phone}
              </a>
            </div>
          </div>
        </div>
        <div>
          {FAQS.map((f) => (
            <details key={f.q} className="lcs-faq__item">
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
  );
}

function Contact() {
  return (
    <section id="contact" className="lcs-sec lcs-contact" aria-labelledby="contact-title">
      <div className="lcs-wrap lcs-contact__inner">
        <div>
          <h2 id="contact-title" className="lcs-t2 lcs-contact__title">
            Become A Yoga Teacher
          </h2>
          <p className="lcs-t6">Request info about courses, locations, prices, packages or ask directly to one of our teachers. Someone from our team will be in touch.</p>
          <dl className="mt-8 grid gap-4 text-[15px]">
            <div>
              <dt className="lcs-t5 lcs-muted">Email</dt>
              <dd>
                <a className="lcs-link" href={`mailto:${SHAMBALA.email}`}>
                  {SHAMBALA.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="lcs-t5 lcs-muted">Phone &amp; WhatsApp</dt>
              <dd>
                <a className="lcs-link" href={SHAMBALA.whatsapp} target="_blank" rel="noreferrer">
                  {SHAMBALA.phone}
                </a>
              </dd>
            </div>
          </dl>
        </div>
        <InquiryForm />
      </div>
    </section>
  );
}
