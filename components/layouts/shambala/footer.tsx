import Image from "next/image";
import Link from "next/link";
import { BASE, POLICY_LINKS, SHAMBALA } from "@/lib/layouts/shambala";
import { SHAMBALA_LOCATIONS } from "@/lib/layouts/shambala-locations";

export function ShambalaFooter() {
  return (
    <footer className="lcs-footer">
      <div className="lcs-footer__top">
        <div className="grid content-start gap-5">
          <Link href={BASE} className="flex items-center gap-3 font-[family-name:var(--display)] text-[21px]">
            <span className="lcs-mark text-white" aria-hidden />
            {SHAMBALA.name}
          </Link>
          <p className="max-w-[340px] text-[15px] text-[var(--c7)]">
            A non-dogmatic, Yoga Alliance certified school. 200-hour teacher trainings in six homes across Thailand, Portugal and Spain, since 2017.
          </p>
          <div className="lcs-footer__badges">
            <Image src="/img/shambala/brand/logo-white.webp" alt={`${SHAMBALA.name} mandala`} width={64} height={64} />
            <Image src="/img/shambala/brand/ya-rys-white.webp" alt="Yoga Alliance Registered Yoga School RYS 200" width={64} height={64} />
            <a href={SHAMBALA.social.tripadvisor} target="_blank" rel="noreferrer" aria-label="TripAdvisor Travelers' Choice">
              {/* Remote badge from TripAdvisor's CDN, as on the original site. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="https://static.tacdn.com/img2/travelers_choice/widgets/tchotel_2026_L.png" alt="TripAdvisor Travelers' Choice 2026" width={64} height={64} />
            </a>
          </div>
        </div>

        <div className="lcs-footer__col">
          <h2>Teacher Training</h2>
          <ul>
            <li>
              <Link className="lcs-link" href={`${BASE}/200h`}>
                200 Hours Yoga Training
              </Link>
            </li>
            <li>
              <a className="lcs-link" href={SHAMBALA.online.yin} target="_blank" rel="noreferrer">
                50h Online Yin TTC
              </a>
            </li>
            <li>
              <a className="lcs-link" href={SHAMBALA.online.zeroToYogi} target="_blank" rel="noreferrer">
                7-Day From Zero To Yogi
              </a>
            </li>
            <li>
              <Link className="lcs-link" href={`${BASE}/dates`}>
                Dates &amp; Rates
              </Link>
            </li>
            <li>
              <Link className="lcs-link" href={`${BASE}/offers`}>
                Offers
              </Link>
            </li>
            <li>
              <Link className="lcs-link" href={`${BASE}/gift-voucher`}>
                Gift Voucher
              </Link>
            </li>
          </ul>
        </div>

        <div className="lcs-footer__col">
          <h2>Locations</h2>
          <ul>
            {SHAMBALA_LOCATIONS.map((l) => (
              <li key={l.slug}>
                <Link className="lcs-link" href={`${BASE}/locations/${l.slug}`}>
                  {l.place}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lcs-footer__col">
          <h2>Terms &amp; Conditions</h2>
          <ul>
            {POLICY_LINKS.map((l) => (
              <li key={l.href}>
                <Link className="lcs-link text-[14px]" href={l.href}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <dl className="lcs-footer__contact">
          <dt>Get connected</dt>
          <dd>
            <a className="lcs-link" href={`mailto:${SHAMBALA.email}`}>
              {SHAMBALA.email}
            </a>
          </dd>
          <dt>Phone &amp; WhatsApp</dt>
          <dd>
            <a className="lcs-link" href={SHAMBALA.phoneHref}>
              {SHAMBALA.phone}
            </a>
          </dd>
          <dt>Follow us</dt>
          <dd className="flex flex-wrap gap-x-5 gap-y-2">
            <a className="lcs-link" href={SHAMBALA.social.facebook} target="_blank" rel="noreferrer">
              Facebook
            </a>
            <a className="lcs-link" href={SHAMBALA.social.youtube} target="_blank" rel="noreferrer">
              YouTube
            </a>
            <a className="lcs-link" href={SHAMBALA.social.instagram} target="_blank" rel="noreferrer">
              Instagram
            </a>
          </dd>
        </dl>
      </div>

      <span className="lcs-footer__word" style={{ "--len": 8 } as React.CSSProperties} aria-hidden>
        Shambala
      </span>

      <div className="lcs-footer__bottom">
        <span>
          © 2026, {SHAMBALA.legal}. All rights reserved. · Design:{" "}
          <a className="lcs-link" href="https://8b.com" target="_blank" rel="noreferrer">
            8B
          </a>
        </span>
        <a className="lcs-link" href="#top">
          Back to the top
        </a>
      </div>
    </footer>
  );
}
