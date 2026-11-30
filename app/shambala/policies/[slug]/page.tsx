import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BASE, POLICY_LINKS } from "@/lib/layouts/shambala";
import { SHAMBALA_POLICIES } from "@/lib/layouts/shambala-policies";
import type { PolicyBlock } from "@/lib/layouts/shambala-policies";

export function generateStaticParams() {
  return SHAMBALA_POLICIES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const policy = SHAMBALA_POLICIES.find((p) => p.slug === slug);
  return policy ? { title: policy.title } : {};
}

/** Group consecutive cookie rows into one table. */
type Rendered = PolicyBlock | { t: "cookies"; rows: Extract<PolicyBlock, { t: "cookie" }>[] };

function group(blocks: PolicyBlock[]): Rendered[] {
  const out: Rendered[] = [];
  for (const b of blocks) {
    const last = out[out.length - 1];
    if (b.t === "cookie") {
      if (last && last.t === "cookies") last.rows.push(b);
      else out.push({ t: "cookies", rows: [b] });
    } else out.push(b);
  }
  return out;
}

export default async function PolicyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const policy = SHAMBALA_POLICIES.find((p) => p.slug === slug);
  if (!policy) notFound();

  return (
    <section className="lcs-sec !pt-[clamp(150px,16vw,210px)]" aria-labelledby="policy-title">
      <div className="lcs-wrap grid gap-[clamp(32px,5vw,80px)] lg:grid-cols-[minmax(0,.55fr)_minmax(0,1.45fr)]">
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <p className="lcs-kicker mb-5">Terms &amp; Conditions</p>
          <ul className="grid gap-2 text-[15px]">
            {POLICY_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={l.href === `${BASE}/policies/${policy.slug}` ? "font-semibold" : "lcs-link"} aria-current={l.href === `${BASE}/policies/${policy.slug}` ? "page" : undefined}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </aside>
        <article className="lcs-policy lcs-surface !p-[clamp(24px,4vw,56px)]">
          <p className="lcs-t5 lcs-muted">La Casa Shambala</p>
          <h1 id="policy-title" className="lcs-t3 mt-2">
            {policy.title}
          </h1>
          {policy.updated && <p className="lcs-t5 !mt-4">{policy.updated}</p>}
          {group(policy.blocks).map((b, i) => {
            switch (b.t) {
              case "h2":
                return <h2 key={i}>{b.text}</h2>;
              case "h3":
                return <h3 key={i}>{b.text}</h3>;
              case "h4":
                return <h4 key={i}>{b.text}</h4>;
              case "p":
                return <p key={i}>{b.text}</p>;
              case "ul":
                return (
                  <ul key={i}>
                    {b.items.map((item, j) => (
                      <li key={j}>{item}</li>
                    ))}
                  </ul>
                );
              case "cookies":
                return (
                  <table key={i}>
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Expiration</th>
                        <th>Function</th>
                      </tr>
                    </thead>
                    <tbody>
                      {b.rows.map((r, j) => (
                        <tr key={j}>
                          <td>{r.name}</td>
                          <td>{r.expiry}</td>
                          <td>{r.fn}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                );
              default:
                return null;
            }
          })}
        </article>
      </div>
    </section>
  );
}
