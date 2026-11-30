// Server-safe building blocks for the Shambala template (Farlight atoms).

import Image from "next/image";
import Link from "next/link";
import { Icon } from "./icons";

interface BtnProps {
  href: string;
  children: string;
  light?: boolean;
  className?: string;
  external?: boolean;
}

/** Dark pill with the orange disc (m-btn). */
export function Btn({ href, children, light = false, className = "", external = false }: BtnProps) {
  const inner = (
    <>
      <span className="lcs-btn__label">
        <span className="lcs-btn__text">{children}</span>
      </span>
      <span className="lcs-btn__icon">
        <Icon name="arrow" />
      </span>
    </>
  );
  const cls = `lcs-btn ${light ? "lcs-btn--light" : ""} ${className}`;
  return external ? (
    <a href={href} className={cls} target="_blank" rel="noreferrer">
      {inner}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}

/** White pill with an orange arrow (m-btn-2). */
export function Btn2({ href, children, className = "", external = false }: BtnProps) {
  const inner = (
    <>
      <span className="lcs-btn2__label">
        <span className="lcs-btn2__text">{children}</span>
      </span>
      <Icon name="arrow" className="lcs-btn2__arrow" />
    </>
  );
  return external ? (
    <a href={href} className={`lcs-btn2 ${className}`} target="_blank" rel="noreferrer">
      {inner}
    </a>
  ) : (
    <Link href={href} className={`lcs-btn2 ${className}`}>
      {inner}
    </Link>
  );
}

interface FrameProps {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  position?: string;
  style?: React.CSSProperties;
}

/** A white-rimmed photo window. Size it with className / style. */
export function Frame({ src, alt, className = "", sizes = "(min-width: 1024px) 60vw, 100vw", priority = false, position, style }: FrameProps) {
  return (
    <div className={`lcs-frame ${className}`} style={style}>
      <Image src={src} alt={alt} fill sizes={sizes} priority={priority} style={position ? { objectPosition: position } : undefined} />
    </div>
  );
}

/** The two-column section head: big heading left, lead right. */
export function Head({ title, lead, kicker, id }: { title: React.ReactNode; lead?: React.ReactNode; kicker?: string; id?: string }) {
  return (
    <div className="lcs-head">
      <div className="lcs-in">
        {kicker && <p className="lcs-kicker mb-5">{kicker}</p>}
        <h2 id={id} className="lcs-t3">
          {title}
        </h2>
      </div>
      {lead && <div className="lcs-t6 lcs-in">{lead}</div>}
    </div>
  );
}

export function Paragraphs({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <div className={`lcs-prose ${className}`}>
      {items.map((p) => (
        <p key={p.slice(0, 48)}>{p}</p>
      ))}
    </div>
  );
}

export function BulletList({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={`lcs-list ${className}`}>
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}

interface PageHeroProps {
  image: string;
  kicker: string;
  title: string;
  lead?: string;
  children?: React.ReactNode;
  position?: string;
}

/** Framed photo window for inner pages (non-sticky version of the opening). */
export function PageHero({ image, kicker, title, lead, children, position }: PageHeroProps) {
  return (
    <section className="lcs-op lcs-page-hero" aria-label={title}>
      <div className="lcs-op__stage">
        <div className="lcs-op__rim" />
        <div className="lcs-op__window">
          <div className="lcs-op__media absolute inset-0">
            <div className="lcs-op__drift">
              <Image src={image} alt="" fill priority sizes="100vw" style={position ? { objectPosition: position } : undefined} />
            </div>
          </div>
          <div className="lcs-op__glow" />
          <div className="lcs-op__shade" />
          <div className="lcs-op__title-wrap flex-col items-center gap-5">
            <p className="lcs-kicker text-white">{kicker}</p>
            <h1 className="lcs-op__title lcs-t2">{title}</h1>
          </div>
        </div>
        <div className="lcs-op__ui">
          {lead && (
            <div className="lcs-op__card-l lcs-glass">
              <p className="text-[14.5px] leading-[1.55]">{lead}</p>
            </div>
          )}
          {children}
        </div>
      </div>
    </section>
  );
}
