import { createFileRoute } from "@tanstack/react-router";

import "@/components/site/program-parts.css";
import { CurriculumTracks } from "@/components/site/CurriculumTracks";
import { OfferingCard } from "@/components/site/OfferingCard";
import { InterestCta } from "@/components/site/RegisterCta";
import { PageIntro, SectionHeading, SiteLayout } from "@/components/site/SiteLayout";
import { offerings } from "@/lib/programs-data";
import balloonCar from "@/assets/eng-balloon-car.jpg";
import hydraulic from "@/assets/summer-2025-s25-11.jpg";
import leg from "@/assets/summer-2025-s25-04.jpg";

export const Route = createFileRoute("/design-challenge")({
  head: () => ({
    meta: [
      { title: "Design Challenge | UzoMuta STEM" },
      { name: "description", content: "UzoMuta Design Challenges: real-world scientific and engineering challenges where children design, test and improve a solution." },
      { property: "og:title", content: "Design Challenge | UzoMuta STEM" },
      { property: "og:description", content: "Real-world scientific and engineering challenges for children in Grades K-5." },
      { property: "og:type", content: "website" },
    ],
  }),
  component: DesignChallengePage,
});

const objectives = [
  "Define a real problem and the limits a solution must meet.",
  "Investigate the science behind the problem before building.",
  "Design, build and test a prototype.",
  "Troubleshoot what fails and improve the design.",
  "Explain what was learned and why the design works.",
];

const examples = [
  { src: hydraulic, alt: "Two learners building a hydraulic arm model", title: "Hydraulic arm", text: "Design a working arm that uses liquid pressure to move." },
  { src: leg, alt: "Two learners beside an artificial leg model", title: "Artificial limb", text: "Engineer a leg model and test it against a challenge." },
  { src: balloonCar, alt: "A balloon-powered car", title: "Balloon-powered car", text: "Use force and motion to make a car travel as far as possible." },
];

function DesignChallengePage() {
  const mine = offerings.filter((o) => o.category === "design-challenge");
  return (
    <SiteLayout page="design-challenge">
      <div className="site-content">
        <PageIntro eyebrow="Design Challenge" title="UzoMuta Design Challenges." description="Real-world scientific and engineering challenges. Children investigate a problem, design a solution, test it and explain why it works." />
      </div>

      <section className="section-block section-block--compact">
        <div className="site-content">
          <SectionHeading eyebrow="Objectives" title="What children do in a challenge." />
          <ul className="check-list">
            {objectives.map((o) => <li key={o}>{o}</li>)}
          </ul>
          <p className="gallery-cat__intro"><strong>Eligible grades:</strong> Grades K-5. Challenge details, dates and locations are listed with each challenge below as they are confirmed.</p>
        </div>
      </section>

      <section className="section-block section-block--compact" style={{ background: "var(--brand-soft)" }}>
        <div className="site-content">
          <SectionHeading eyebrow="Examples" title="The kind of challenge to expect." description="These projects were built by UzoMuta STEM learners." />
          <div className="example-grid">
            {examples.map((e) => (
              <figure key={e.title}>
                <img src={e.src} alt={e.alt} loading="lazy" />
                <figcaption><strong>{e.title}</strong><span>{e.text}</span></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section-block section-block--compact">
        <div className="site-content">
          <SectionHeading eyebrow="Challenges and registration" title="Upcoming challenges." />
          <div className="offerings">
            {mine.length > 0 ? (
              mine.map((o) => <OfferingCard key={o.id} offering={o} />)
            ) : (
              <article className="offering offering--empty">
                <div className="offering__top"><span className="offering__badge offering__badge--coming-soon">Coming soon</span></div>
                <h3>The first challenge is being planned.</h3>
                <p className="offering__desc">Dates, locations and fees will be posted here. Join the interest list to hear first.</p>
                <InterestCta category="design-challenge" />
              </article>
            )}
          </div>
        </div>
      </section>

      <CurriculumTracks />
    </SiteLayout>
  );
}
