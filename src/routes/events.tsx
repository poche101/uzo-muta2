import { CalendarDays } from "lucide-react";
import { Link, createFileRoute } from "@tanstack/react-router";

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
      <section className="section-block section-block--compact">
        <div className="site-content">
          <SectionHeading eyebrow="Recent and upcoming" title="A shared question can start anywhere." description="The galleries show what learners did in each session, so families can see the kind of afternoon a child will have. Contact Uzo Muta STEM to ask about the next date." />
          <div className="event-list">
            {[
              { title: "2026 Fall After School", description: "Learners set up cups of water, tested wooden sticks, compared what happened, and talked through the result together.", to: "/gallery" as const, hash: "fall-2026", link: "See the gallery" },
              { title: "2025 Fall After School", description: "Learners listened for the next step, tested whether an egg would stay in water, and watched a careful pour at the table.", to: "/gallery" as const, hash: "fall-2025", link: "See the gallery" },
              { title: "2025 Summer", description: "Learners gathered at name cards, followed a classroom lesson, and looked closely at colored samples and the pattern in the wells.", to: "/gallery" as const, hash: "summer-2025", link: "See the gallery" },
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