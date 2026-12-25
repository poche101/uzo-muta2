import { Link, createFileRoute } from "@tanstack/react-router";

import { ActionLink, PageIntro, SiteLayout } from "@/components/site/SiteLayout";
import roboticsImage from "@/assets/lab-pipetting.jpg";

type Faq = { question: string; answer: string; link?: { to: "/refunds" | "/rules" | "/waiver" | "/privacy" | "/terms"; label: string } };

const groups: { title: string; items: Faq[] }[] = [
  {
    title: "About the programs",
    items: [
      { question: "What is UzoMuta STEM?", answer: "UzoMuta STEM is a hands-on STEAM program for children in Grades K-5. Children learn what happens in an experiment, how and why it happens, and how to use that knowledge to solve problems. UzoMuta means “Path to Learn.”" },
      { question: "Which grades can take part?", answer: "Programs are for ages 5-12, in two learning models. Grades K-2 follow Scientific Exploration, Robotics and Engineering, with hands-on experiments and guided investigations. Grades 3-5 follow Immersive, Project-Based STEAM Learning, working on one major real-world project." },
      { question: "Does my child need prior STEM experience?", answer: "No. Every program starts from the beginning of an idea. Children only need curiosity and a willingness to ask questions and try things." },
      { question: "What will my child learn?", answer: "Children build scientific understanding, critical thinking, creativity, problem-solving, teamwork, confidence and resilience. They also learn to apply what they know to real-world challenges." },
      { question: "Are the programs screen-free?", answer: "Sessions are hands-on and predominantly screen-free. Technology is used only when it supports a specific learning objective." },
    ],
  },
  {
    title: "Registration and payment",
    items: [
      { question: "How do I register?", answer: "Open the Schedule page, or choose a program category and a town. Then use the registration button on the program. Some programs are registered through a town recreation department’s own website, and the button takes you there. Programs that are not open yet have an interest list." },
      { question: "Does submitting a request confirm my child’s place?", answer: "A place is confirmed when you complete the registration process and any payment required for that program. Registration is subject to availability and eligibility." },
      { question: "Do I pay on the UzoMuta STEM registration form?", answer: "The request form on this website does not collect payment. Payment steps for each program are given when you register." },
      { question: "What is the cancellation and refund policy?", answer: "For programs registered directly with UzoMuta STEM, a full refund is available 14 or more calendar days before the program begins, and a 50% refund 7-13 days before. Programs registered through a recreation department follow that department’s policy. Please read the full policy.", link: { to: "/refunds", label: "Cancellation and Refund Policy" } },
    ],
  },
  {
    title: "Materials, safety and supervision",
    items: [
      { question: "What does my child need to bring?", answer: "Materials for experiments and builds are provided. If anything specific is needed, it will be listed with the program details. We encourage children to leave valuables at home." },
      { question: "How are children supervised?", answer: "Instructors lead every session. Children follow instructor directions, stay in their activity areas, and are released only to authorized individuals at pickup.", link: { to: "/rules", label: "Rules and Regulations" } },
      { question: "How is safety handled in experiments?", answer: "Children use scientific materials, robotics equipment and tools only as directed. Protective equipment, such as lab coats and goggles, is used where needed." },
      { question: "My child has allergies or a medical need. What should I do?", answer: "Please tell us about allergies, medical conditions and accommodation needs before your child takes part, so we can plan reasonable accommodations." },
      { question: "Are photos and videos of my child taken?", answer: "Photos and videos may be taken during programs. Identifiable images of children are used publicly only with parent or guardian consent. Media consent is optional and is not a condition of participation.", link: { to: "/privacy", label: "Privacy Policy" } },
    ],
  },
  {
    title: "Groups, parties and contact",
    items: [
      { question: "Can a school or community group ask about a custom program?", answer: "Yes. UzoMuta STEM offers customized programs for schools, recreation departments and community partners. Use the contact form to describe your group." },
      { question: "Can I ask about a STEM birthday party?", answer: "Yes. See the Birthday Parties page for themes and details, then send the inquiry form with your preferred date, your child’s age and the expected group size." },
      { question: "Where are programs held?", answer: "Programs run in Bedford, Burlington, Lexington and Woburn, and we are adding more places. Each program lists its location. Programs without a location say “To be announced.”" },
      { question: "How do I contact UzoMuta STEM?", answer: "Email admin@uzomuta.com, use the contact form, or message us on Instagram, TikTok or Facebook." },
    ],
  },
];

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "Frequently Asked Questions | UzoMuta STEM" },
      { name: "description", content: "Answers about UzoMuta STEM programs, prior experience, materials, safety, registration, cancellations and refunds." },
      { property: "og:title", content: "Frequently Asked Questions | UzoMuta STEM" },
      { property: "og:description", content: "Find answers to common questions about programs and registration requests." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: FaqPage,
});

function FaqPage() {
  return (
    <SiteLayout page="faq">
      <div className="site-content">
        <PageIntro eyebrow="Frequently asked questions" title="Answers for parents." description="Prior experience, materials, supervision, safety, allergies, registration, cancellations and refunds. If your question is not here, write to us." image={{ src: roboticsImage, alt: "Learners gathered in the room for an after-school session" }} />
      </div>
      <section className="section-block section-block--compact">
        <div className="site-content faq-list">
          {groups.map((group) => (
            <div key={group.title}>
              <h2 style={{ margin: "2rem 0 0.8rem", fontSize: "1.5rem" }}>{group.title}</h2>
              {group.items.map((item) => (
                <details className="faq-item" key={item.question}>
                  <summary>{item.question}</summary>
                  <p>{item.answer}{item.link ? <> <Link to={item.link.to}>{item.link.label}</Link>.</> : null}</p>
                </details>
              ))}
            </div>
          ))}
        </div>
      </section>
      <section className="section-block section-block--compact">
        <div className="site-content callout-band">
          <h2>Still wondering about something?</h2>
          <ActionLink to="/contact">Contact us</ActionLink>
        </div>
      </section>
    </SiteLayout>
  );
}