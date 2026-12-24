import { Link, createFileRoute } from "@tanstack/react-router";

import { PageIntro, SiteLayout, SectionHeading } from "@/components/site/SiteLayout";
import { AmpText, ProgramDetailList, RegisterButton } from "@/components/site/program-parts";
import "@/components/site/program-parts.css";
import { learningAreas, learningOutcomes, otherPrograms, programFormats, type Program } from "@/lib/site-data";
import discoveryImage from "@/assets/lab-pixel-art.jpg";

export const Route = createFileRoute("/programs")({
  head: () => ({
    meta: [
      { title: "STEM Programs | UzoMuta STEM" },
      { name: "description", content: "After-school STEM, summer camps and workshops for children in Grades K-5, covering science, engineering, biomedical engineering, robotics and technology." },
      { property: "og:title", content: "STEM Programs | UzoMuta STEM" },
      { property: "og:description", content: "Find a hands-on program for your child, with grades, dates, times, fees and registration details." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProgramsPage,
});

function ProgramBlock({ program, showFacts }: { program: Program; showFacts: boolean }) {
  return (
    <article className="program-block" id={program.slug}>
      <div className="program-block__media">
        {program.image ? (
          <img src={program.image} alt={program.imageAlt} loading="lazy" style={{ objectPosition: program.imagePosition }} />
        ) : (
          <div className="program-block__icon" aria-hidden="true">⚙</div>
        )}
      </div>
      <div>
        <h3><AmpText text={program.name} /></h3>
        <p className="program-block__tag">{program.tagline}</p>
        <p>{program.summary}</p>
        {program.activities.length ? (
          <>
            <h4>Example activities</h4>
            <ul>{program.activities.map((a) => <li key={a}>{a}</li>)}</ul>
          </>
        ) : null}
        {program.outcomes.length ? (
          <>
            <h4>Learning outcomes</h4>
            <ul>{program.outcomes.map((a) => <li key={a}>{a}</li>)}</ul>
          </>
        ) : null}
        {showFacts ? <ProgramDetailList program={program} /> : null}
        <div className="program-block__actions">
          {showFacts ? <RegisterButton program={program} /> : null}
          {!showFacts && program.slug === "birthday-parties" ? <Link className="hub-btn" to="/birthday-parties">Plan a party</Link> : null}
          {!showFacts && program.slug !== "birthday-parties" ? <Link className="hub-btn" to="/contact">Ask about this program</Link> : null}
        </div>
      </div>
    </article>
  );
}

function ProgramsPage() {
  return (
    <SiteLayout page="programs">
      <div className="site-content">
        <PageIntro
          eyebrow="Programs"
          title="Learn it. Build it. Understand it."
          description="Choose a format that fits your family: after-school sessions, summer camps or workshops. Every format covers the same learning areas, from chemistry to engineering and robotics."
          image={{ src: discoveryImage, alt: "A smiley face made of colored liquid on a laboratory well plate" }}
        />
      </div>

      <section className="section-block section-block--compact" style={{ background: "var(--brand-soft)" }}>
        <div className="site-content">
          <SectionHeading eyebrow="Formats" title="How your child joins." description="Grades K-2 explore Scientific Exploration, Robotics and Engineering. Grades 3-5 take part in Immersive, Project-Based STEAM Learning. Dates, locations and fees appear below as soon as they are confirmed." />
          {programFormats.map((p) => <ProgramBlock key={p.slug} program={p} showFacts />)}
        </div>
      </section>

      <section className="section-block section-block--compact">
        <div className="site-content">
          <SectionHeading eyebrow="Learning areas" title="What children explore." description="These subjects run through every format. They are not separate programs to buy." />
          <div className="program-split">
            {learningAreas.map((p) => (
              <article className="program-block" style={{ gridTemplateColumns: "1fr", marginTop: 0 }} key={p.slug} id={p.slug}>
                <h3><AmpText text={p.name} /></h3>
                <p className="program-block__tag">{p.tagline}</p>
                <p>{p.summary}</p>
                <h4>Example activities</h4>
                <ul>{p.activities.map((a) => <li key={a}>{a}</li>)}</ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="hub-why">
        <div className="site-content">
          <h2>What every child develops</h2>
          <ul className="outcomes-grid">
            {learningOutcomes.map((o) => (
              <li key={o.title}><strong>{o.title}</strong><span>{o.copy}</span></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-block section-block--compact" style={{ background: "var(--brand-soft)" }}>
        <div className="site-content">
          <SectionHeading eyebrow="For groups" title="Schools, partners and parties." />
          {otherPrograms.map((p) => <ProgramBlock key={p.slug} program={p} showFacts={false} />)}
        </div>
      </section>
    </SiteLayout>
  );
}
