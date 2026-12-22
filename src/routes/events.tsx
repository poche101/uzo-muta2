import { CalendarDays } from "lucide-react";
import { Link, createFileRoute } from "@tanstack/react-router";

import { FallAfterSchool } from "@/components/site/FallAfterSchool";
import { SummerShowcase } from "@/components/site/SummerShowcase";
import { ActionLink, PageIntro, SiteLayout, SectionHeading } from "@/components/site/SiteLayout";
import sessionPhoto from "@/assets/fall-2026-2.jpg";

export const Route = createFileRoute("/events")({
  head: () => ({
    meta: [
      { title: "Events & Activities | Uzo Muta STEM" },
      { name: "description", content: "Ask about upcoming STEM camps, workshops and special activities from Uzo Muta STEM." },
      { property: "og:title", content: "Events & Activities | Uzo Muta STEM" },
      { property: "og:description", content: "Connect with Uzo Muta STEM for details about upcoming learning activities." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: EventsPage,
});

function EventsPage() {
  return (
    <SiteLayout page="events">
      <div className="site-content">
        <PageIntro eyebrow="Events & activities" title="Make a day of discovery." description="Camps, workshops and special events offer focused time to make, explore and solve together. Ask us what’s coming up for your group." image={{ src: sessionPhoto, alt: "Children working together at the 2026 Fall After School session" }}>
          <ActionLink to="/contact">Ask about upcoming dates</ActionLink>
        </PageIntro>
      </div>
      <section className="section-block forest-band">
        <div className="site-content">
          <SectionHeading eyebrow="What your child will do" title="A session, step by step." description="Every session follows the same simple rhythm for learners ages 5-12, whether it is after school, over the summer or at a weekend event." />
          <div className="steps-grid steps-grid--four">
            <article><span className="steps-grid__number">01</span><h3>Ask</h3><p>Each session opens with a question or challenge learners can test for themselves.</p></article>
            <article><span className="steps-grid__number">02</span><h3>Build</h3><p>Learners set up materials, such as cups, sticks, eggs and samples, and plan what to try.</p></article>
            <article><span className="steps-grid__number">03</span><h3>Test</h3><p>They compare results, notice what changed and talk through why with their group.</p></article>
            <article><span className="steps-grid__number">04</span><h3>Try again</h3><p>Learners adjust the idea and test it once more, so they learn from every attempt.</p></article>
          </div>
        </div>
      </section>
      <FallAfterSchool />
      <SummerShowcase />
      <section className="section-block section-block--compact">
        <div className="site-content">
          <SectionHeading eyebrow="Recent and upcoming" title="A shared question can start anywhere." description="Each gallery is a photo record of a real session. Browse them to see the materials, the teamwork and the kind of afternoon your child can expect, then contact Uzo Muta STEM to ask about the next date." />
          <div className="event-list">
            {[
              { title: "2026 Fall After School", description: "Learners set up cups of water, tested wooden sticks, compared what happened, and talked through the result together.", to: "/gallery" as const, hash: "fall-2026", link: "See the gallery" },
              { title: "2025 Fall After School", description: "Learners listened for the next step, tested whether an egg would stay in water, and watched a careful pour at the table.", to: "/gallery" as const, hash: "fall-2025", link: "See the gallery" },
              { title: "2025 Summer", description: "Learners built models from craft sticks and tubing, tested them with syringes, worked through math on the whiteboard, and compared colored liquids in test tubes.", to: "/gallery" as const, hash: "summer-2025", link: "See the gallery" },
              { title: "STEM workshops", description: "Project-based sessions built around a theme, question or shared interest.", to: "/contact" as const, hash: undefined, link: "Ask us" },
              { title: "Seasonal camps", description: "A chance to explore creative challenges and experiments together.", to: "/contact" as const, hash: undefined, link: "Ask us" },
              { title: "Special events", description: "Focused learning experiences for schools, families and community groups.", to: "/contact" as const, hash: undefined, link: "Ask us" },
            ].map((event) => (
              <article className="event-list__item" key={event.title}>
                <span className="event-list__mark"><CalendarDays aria-hidden="true" /></span>
                <div><h3>{event.title}</h3><p>{event.description}</p></div>
                <Link className="text-link" to={event.to} hash={event.hash}>{event.link} <span className="sr-only">about {event.title}</span></Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}