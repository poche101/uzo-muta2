import { Link } from "@tanstack/react-router";

import "./program-parts.css";
import { PageIntro, SiteLayout } from "./SiteLayout";
import { policies, type Policy, type PolicyItem } from "@/lib/policies";

const links: { slug: Policy["slug"]; to: "/rules" | "/waiver" | "/privacy" | "/terms" | "/refunds"; label: string }[] = [
  { slug: "rules", to: "/rules", label: "Rules and Regulations" },
  { slug: "waiver", to: "/waiver", label: "Release and Waiver" },
  { slug: "privacy", to: "/privacy", label: "Privacy Policy" },
  { slug: "terms", to: "/terms", label: "Terms and Conditions" },
  { slug: "refunds", to: "/refunds", label: "Cancellation and Refund Policy" },
];

function Items({ items }: { items: PolicyItem[] }) {
  return (
    <>
      {items.map((item, i) =>
        "p" in item ? (
          <p key={i}>{item.p}</p>
        ) : (
          <ul key={i}>
            {item.ul.map((li) => (
              <li key={li}>{li}</li>
            ))}
          </ul>
        ),
      )}
    </>
  );
}

export function PolicyPage({ slug }: { slug: Policy["slug"] }) {
  const policy = policies.find((p) => p.slug === slug)!;
  return (
    <SiteLayout page="policies">
      <div className="site-content">
        <PageIntro eyebrow="Policies" title={policy.title} description="UzoMuta STEM. Questions about this policy? Email admin@uzomuta.com." />
        <div className="policy">
          <nav className="policy__nav" aria-label="Policies">
            {links.map((l) => (
              <Link key={l.slug} to={l.to} aria-current={l.slug === slug ? "page" : undefined}>
                {l.label}
              </Link>
            ))}
          </nav>
          <article className="policy__body">
            <Items items={policy.intro} />
            {policy.sections.map((s) => (
              <section key={s.h}>
                <h2>{s.h}</h2>
                <Items items={s.items} />
              </section>
            ))}
          </article>
        </div>
      </div>
    </SiteLayout>
  );
}
