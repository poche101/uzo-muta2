import { createFileRoute } from "@tanstack/react-router";

import { ActionLink, PageIntro, SiteLayout } from "@/components/site/SiteLayout";
import roboticsImage from "@/assets/lab-pipetting.jpg";

/*
 * REVIEW BEFORE LAUNCH: answers marked "policy" below do not state a rule because
 * the real policy has not been supplied. They tell families to ask, instead of
 * promising something. Replace them with the real policy when it is confirmed.
 */
const groups: { title: string; items: { question: string; answer: string }[] }[] = [
  {
    title: "About the program",
    items: [
      { question: "What is UzoMuta STEM?", answer: "UzoMuta STEM is a hands-on STEAM program for children in Grades K-5. Children learn what happens in an experiment, how and why it happens, and how to apply that knowledge to real problems. UzoMuta means “Path to Learn.”" },
      { question: "What ages and grades can take part?", answer: "Programs are for ages 5-12. Grades K-2 explore Scientific Exploration, Robotics and Engineering. Grades 3-5 take part in Immersive, Project-Based STEAM Learning." },
      { question: "Does my child need prior STEM experience?", answer: "No. Every session starts from the beginning of an idea. Children only need curiosity and a willingness to ask questions and try things." },
      { question: "What is the difference between a program format and a learning area?", answer: "Formats are how you join: after-school sessions, summer camps, and workshops or special events. Learning areas are what children explore inside them: science and chemistry, engineering and design, biomedical engineering, and robotics and technology." },
      { question: "What will my child learn?", answer: "Beyond subject knowledge, children build scientific curiosity, critical thinking, creativity, problem-solving, teamwork, confidence, resilience, and the ability to apply what they know to real-world challenges." },
    ],
  },
  {
    title: "Registration and payment",
    items: [
      { question: "How do I register?", answer: "Open the program on the Programs page or the Upcoming Programs section on the home page and use its registration button. Programs that are not yet open show “Join Our Interest List” so you can be contacted first." },
      { question: "Does submitting the form confirm a place?", answer: "No. A request is not a confirmed place. The UzoMuta STEM team follows up with current details." },
      { question: "Do I pay when I register?", answer: "The registration form does not collect payment. Fees for each program are listed on its program card once confirmed, or you can ask us directly." },
      { question: "What are the cancellation and refund terms? (policy)", answer: "Terms can differ by program. Please contact us before registering and we will confirm the cancellation and refund terms for that program in writing." },
    ],
  },
  {
    title: "Materials, safety and supervision",
    items: [
      { question: "What materials does my child need to bring?", answer: "Materials for the experiments and builds are provided for the session. If anything specific is needed, such as closed-toe shoes or a water bottle, it will be sent with the registration details." },
      { question: "How are children supervised?", answer: "Sessions are led by instructors with a scientific and engineering background. Please ask about the instructor-to-child ratio for the program you are considering. (policy)" },
      { question: "How is safety handled in experiments?", answer: "Children learn laboratory safety first and use protective equipment such as lab coats and goggles. Every experiment is introduced and guided by an instructor." },
      { question: "My child has allergies or a medical need. What should I do?", answer: "Please tell us on the registration form or by email before the first session so we can review the materials being used. (policy)" },
      { question: "Are photos and videos taken during sessions?", answer: "Photos and video may be used to show what children learned. Parents who do not want their child shown can tell us and we will respect that. Children are only shown with parent permission." },
    ],
  },
  {
    title: "Groups, parties and contact",
    items: [
      { question: "Can a school or community group ask about a custom program?", answer: "Yes. UzoMuta STEM offers customized programs for schools, recreation departments and community partners. Use the contact form to describe your group." },
      { question: "Can I ask about a STEM birthday party?", answer: "Yes. The birthday form collects a preferred date, the child’s age, the expected group size and activity ideas." },
      { question: "Where are programs held?", answer: "Locations are listed on each program once confirmed. Programs without a location say “To be announced.”" },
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
                  <summary>{item.question.replace(" (policy)", "")}</summary>
                  <p>{item.answer.replace(" (policy)", "")}</p>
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