import { Link, createFileRoute } from "@tanstack/react-router";

import { SiteLayout, ActionLink } from "@/components/site/SiteLayout";
import { programs } from "@/lib/site-data";
import heroImage from "@/assets/fall-2026-2.jpg";
import discoveryImage from "@/assets/session-bowl.jpg";
import roboticsImage from "@/assets/fall-2026-1.jpg";
import scienceImage from "@/assets/session-eggs.jpg";
import technologyImage from "@/assets/fall-2026-4.jpg";
import engineeringImage from "@/assets/fall-2026-3.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Uzo Muta STEM | Hands-On STEM Learning" },
      { name: "description", content: "Hands-on STEM enrichment where young learners ask questions, build ideas and discover what they can do." },
      { property: "og:title", content: "Uzo Muta STEM | Hands-On STEM Learning" },
      { property: "og:description", content: "A hands-on path to learn, make and explore science, technology, engineering and math." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

const benefits = [
  { title: "A question worth chasing", copy: "Each session starts with something learners can wonder about, then test." },
  { title: "Skills they can use", copy: "Science, design, and problem-solving show up while a project is still in their hands." },
  { title: "Room to try again", copy: "A first model is a starting point. Adjusting it is part of the work." },
  { title: "Made for the group", copy: "After-school sessions, workshops, camps, and visits shaped for schools and families." },
];

const pillars = [
  {
    title: "Science",
    copy: "Observe, predict, and notice what changes when an experiment gets a fair test.",
    image: scienceImage,
    alt: "Cups of water holding eggs during a hands-on test",
  },
  {
    title: "Technology",
    copy: "Use approachable tools, from simple builds to coding ideas, to turn a plan into something that works.",
    image: technologyImage,
    alt: "Two boys comparing cups of water and holding wooden sticks",
  },
  {
    title: "Engineering",
    copy: "Sketch it, build it, and improve it. Every wobble is information for the next version.",
    image: engineeringImage,
    alt: "Children testing wooden sticks in cups of water",
  },
  {
    title: "Math",
    copy: "Measurement, pattern, and careful counting show up whenever a design has to fit and hold.",
    image: roboticsImage,
    alt: "Two learners at a table of water cups, with an adult nearby",
  },
];

const faqs = [
  { question: "What ages can take part?", answer: "Age ranges depend on the program. Share the learner’s age and the activity you have in mind, and we can point you to a current option." },
  { question: "How do I request a place?", answer: "A parent or guardian can send a registration request through the form. Sending it starts the conversation. It is not a confirmed place." },
  { question: "Do I pay when I register?", answer: "No payment is collected on the form. Pricing and next steps are discussed directly." },
];

function HomePage() {
  return (
    <SiteLayout page="home">
      <section className="lab-hero">
        <div className="lab-hero__photo" aria-hidden="true">
          <img src={heroImage} alt="" />
        </div>
        <div className="lab-hero__veil" aria-hidden="true" />
        <div className="lab-hero__card">
          <h1>Ask a question. Then make the answer.</h1>
          <p className="lab-hero__accent">Imagine it. Build it. Try again.</p>
          <ActionLink to="/register">Register for a program</ActionLink>
          <p className="lab-hero__note"><strong>Uzo Muta</strong> means “Path to Learn.”</p>
        </div>
      </section>

      <section className="lab-split">
        <div className="lab-split__media">
          <img src={discoveryImage} alt="An instructor pouring water while two children watch" />
        </div>
        <div className="lab-split__copy">
          <h2>Why hands-on STEM stays with them</h2>
          <p>
            Parents, schools, and community partners come looking for a place where curiosity has somewhere to go.
            Learners leave with a project they tested themselves, and a clearer sense of what they can figure out next.
          </p>
          <p className="lab-split__label">What learners practice</p>
          <ul>
            {benefits.map((item) => (
              <li key={item.title}>
                <strong>{item.title}.</strong> {item.copy}
              </li>
            ))}
          </ul>
          <ActionLink to="/programs">See current programs</ActionLink>
        </div>
      </section>

      <section className="lab-studio">
        <div className="lab-studio__copy">
          <h2>A room built for trying</h2>
          <p>
            Workshops, after-school sessions, and special visits give young makers a table, a question, and time to see an idea through.
          </p>
          <ActionLink to="/about">Get to know us</ActionLink>
        </div>
        <div className="lab-studio__media">
          <img src={roboticsImage} alt="Two learners at a table of water cups, with an adult nearby" />
        </div>
      </section>

      <section className="lab-steps">
        <div className="site-content">
          <h2>Get started in 3 easy steps</h2>
          <ol>
            <li><strong>Ask.</strong> Tell us the ages, the group, and what you are curious about.</li>
            <li><strong>Choose.</strong> Pick a program, workshop, camp, or a visit shaped for your school or family.</li>
            <li><strong>Make.</strong> Learners build, test, and take the next question home with them.</li>
          </ol>
          <ActionLink to="/contact">Start a conversation</ActionLink>
        </div>
      </section>

      <section className="section-block">
        <div className="site-content lab-offer">
          <div>
            <h2>Explore what is on offer</h2>
            <ul>
              {programs.slice(0, 6).map((program) => (
                <li key={program.slug}>{program.name}</li>
              ))}
            </ul>
            <ActionLink to="/programs" variant="outline">All programs</ActionLink>
          </div>
          <div className="lab-offer__photo">
            <img src={engineeringImage} alt="Children testing wooden sticks in cups of water" />
          </div>
        </div>
      </section>

      <section className="section-block section-block--compact lab-pillars">
        <div className="site-content">
          <h2>Science, technology, engineering, and math in the same project</h2>
          <div className="pillar-grid">
            {pillars.map((pillar) => (
              <article key={pillar.title}>
                <img src={pillar.image} alt={pillar.alt} />
                <h3>{pillar.title}</h3>
                <p>{pillar.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-block section-block--compact">
        <div className="site-content lab-faq">
          <div>
            <h2>Questions families ask first</h2>
            <Link className="text-link" to="/faq">Read all answers</Link>
          </div>
          <div className="faq-list">
            {faqs.map((item) => (
              <details className="faq-item" key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section-block section-block--compact">
        <div className="site-content callout-band">
          <h2>Have a question, a group, or a celebration in mind?</h2>
          <div className="flex flex-wrap gap-3">
            <ActionLink to="/contact">Get in touch</ActionLink>
            <ActionLink to="/birthday-parties" variant="outline">Birthday parties</ActionLink>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
