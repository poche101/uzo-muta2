import { useEffect, useState } from "react";

import "./program-parts.css";
import { PageIntro, SectionHeading, SiteLayout, type SitePage } from "./SiteLayout";
import { OfferingCard } from "./OfferingCard";
import { InterestCta } from "./RegisterCta";
import { CurriculumTracks } from "./CurriculumTracks";
import { categories, getLocation, locationLabel, locations, offerings, type CategorySlug } from "@/lib/programs-data";

export function CategoryPage({ slug, page, initialLocation }: { slug: CategorySlug; page: SitePage; initialLocation: string | undefined }) {
  const category = categories.find((c) => c.slug === slug)!;
  const [loc, setLoc] = useState<string>(initialLocation && getLocation(initialLocation) ? initialLocation : "all");

  useEffect(() => {
    setLoc(initialLocation && getLocation(initialLocation) ? initialLocation : "all");
  }, [initialLocation]);

  const inView = locations.filter((l) => loc === "all" || l.slug === loc);
  const mine = offerings.filter((o) => o.category === slug);

  return (
    <SiteLayout page={page}>
      <div className="site-content">
        <PageIntro eyebrow={category.label} title={category.title} description={category.intro} />
      </div>

      <section className="section-block section-block--compact">
        <div className="site-content">
          <SectionHeading eyebrow="Step 1" title="Choose a location." />
          <div className="gallery-cats" role="group" aria-label="Location">
            <button type="button" aria-pressed={loc === "all"} onClick={() => setLoc("all")}>All locations</button>
            {locations.map((l) => (
              <button type="button" key={l.slug} aria-pressed={loc === l.slug} onClick={() => setLoc(l.slug)}>
                {l.name}
              </button>
            ))}
          </div>

          <h2 className="offerings-title">Step 2: Choose a program and register.</h2>
          <div className="offerings">
            {inView.map((l) => {
              const here = mine.filter((o) => o.location === l.slug);
              if (here.length > 0) return here.map((o) => <OfferingCard key={o.id} offering={o} />);
              return (
                <article className="offering offering--empty" key={l.slug}>
                  <div className="offering__top">
                    <span className="offering__badge offering__badge--coming-soon">Coming soon</span>
                  </div>
                  <h3>{locationLabel(l.slug)}</h3>
                  <p className="offering__desc">No {category.label.toLowerCase()} program is listed here yet. Join the interest list and we will contact you when dates are set.</p>
                  <InterestCta category={slug} location={l.slug} />
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <CurriculumTracks />
    </SiteLayout>
  );
}
