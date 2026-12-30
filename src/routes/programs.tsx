import { Link, createFileRoute } from "@tanstack/react-router";

import { PageIntro, SiteLayout, SectionHeading } from "@/components/site/SiteLayout";
import { AmpText } from "@/components/site/program-parts";
import "@/components/site/program-parts.css";
import { Slides } from "@/components/site/Slides";
import { CurriculumTracks } from "@/components/site/CurriculumTracks";
import { learningAreas, learningOutcomes, otherPrograms, type Program } from "@/lib/site-data";
import discoveryImage from "@/assets/lab-pixel-art.jpg";

export const Route = createFileRoute("/programs")({
  head: () => ({
    meta: [
      { title: "What Children Explore | UzoMuta STEM" },
      { name: "description", content: "The learning areas in every UzoMuta STEM program: science and chemistry, engineering and design, biomedical engineering, and robotics and technology." },
      { property: "og:title", content: "What Children Explore | UzoMuta STEM" },
      { property: "og:description", content: "Science, engineering, biomedical engineering and robotics for children in Grades K-5." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProgramsPage,
});

function ProgramBlock({ program }: { program: Program }) {
  return (
    <article className="program-block" id={program.slug}>
      <div className="program-block__media">
        {program.slides ? (
          <Slides slides={program.slides} label={`${program.name} photos`} />
        ) : program.image ? (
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
        <div className="program-block__actions">
          {program.slug === "birthday-parties" ? <Link className="hub-btn" to="/birthday-parties">Plan a party</Link> : null}
          {program.slug === "custom-programs" ? <Link className="hub-btn" to="/contact">Ask about a custom program</Link> : null}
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
          eyebrow="Learning areas"
          title="What children explore."
          description="Every program, whether after-school, weekend, summer camp or school vacation, draws on these four learning areas."
        />
      </div>

      <section className="section-block section-block--compact" style={{ background: "var(--brand-soft)" }}>
        <div className="site-content">
          <SectionHeading eyebrow="Learning areas" title="Four ways to understand how things work." />
          {learningAreas.map((p) => <ProgramBlock key={p.slug} program={p} />)}
          <p style={{ marginTop: "1.6rem" }}><Link className="register-cta register-cta--big" to="/schedule">Find a Program and Register</Link></p>
        </div>
      </section>

      <CurriculumTracks />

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

      <section className="section-block section-block--compact">
        <div className="site-content">
          <SectionHeading eyebrow="For groups" title="Schools, partners and parties." />
          {otherPrograms.map((p) => <ProgramBlock key={p.slug} program={p} />)}
        </div>
      </section>
    </SiteLayout>
  );
}
