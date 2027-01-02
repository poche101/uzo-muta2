import { useEffect, useRef } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";

import { SiteLayout } from "@/components/site/SiteLayout";
import { Testimonials } from "@/components/site/Testimonials";
import { HomeHighlights } from "@/components/site/HomeHighlights";
import { AmpText } from "@/components/site/program-parts";
import { InterestCta, RegisterCta } from "@/components/site/RegisterCta";
import { CurriculumTracks } from "@/components/site/CurriculumTracks";
import { categories, locationLabel, offerings } from "@/lib/programs-data";
import "@/components/site/program-parts.css";
import "@/components/site/slides.css";
import { learningAreas } from "@/lib/site-data";
import heroVideo from "@/assets/hero-montage.mp4";
import heroPoster from "@/assets/hero-montage-poster.jpg";
import doorPhoto from "@/assets/lab-coats-door.jpg";
import dnaModel from "@/assets/bio-dna-model.jpg";
import s13 from "@/assets/summer-2025-s25-13.jpg";
import petri from "@/assets/lab-petri-dishes.jpg";
import s14 from "@/assets/summer-2025-s25-14.jpg";
import s04 from "@/assets/summer-2025-s25-04.jpg";
import joinImage from "@/assets/lab-cylinder.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "UzoMuta STEM | Learn It. Build It. Understand It." },
      { name: "description", content: "Hands-on STEAM learning for children in Grades K-5. UzoMuta STEM helps children understand what happens, how and why it happens, and how to apply it." },
      { property: "og:title", content: "UzoMuta STEM | Learn It. Build It. Understand It." },
      { property: "og:description", content: "Hands-on STEAM learning that connects scientific knowledge to real-world problem solving." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

const whyChoose = [
  { title: "Understanding Beyond Experimentation", copy: "Children don\u2019t just perform experiments or follow instructions. They investigate how and why things happen, developing a deeper understanding of scientific principles." },
  { title: "Real-World Science and Engineering", copy: "Children apply scientific knowledge to meaningful, real-world challenges, connecting what they learn to the world around them." },
  { title: "Purposefully Designed Curriculum", copy: "Our curriculum is intentionally structured around age-appropriate learning objectives, with interconnected activities that build knowledge, skills and understanding." },
  { title: "Creativity, Innovation and Independent Thinking", copy: "Children are encouraged to question, explore different possibilities, develop their own solutions, test ideas and learn from failure rather than simply follow predetermined steps." },
  { title: "Leadership, Collaboration and Confidence", copy: "Through hands-on challenges, children learn to communicate their ideas, take initiative, work collaboratively, make decisions and build confidence in their abilities." },
];

const labPhotos = [
  { src: doorPhoto, pos: "center 30%", alt: "Five children in lab coats and goggles at the door of a laboratory", cap: "Lab coats and goggles: working like scientists" },
  { src: dnaModel, pos: "center 30%", alt: "A girl holding a bead model of DNA", cap: "Modeling the structure of DNA" },
  { src: s13, pos: "center 45%", alt: "Learners and an instructor building at a table beneath a screen showing a build guide", cap: "Following a design guide to build a model" },
  { src: petri, pos: "center 50%", alt: "Labelled petri dishes set out for an investigation", cap: "Labelled petri dishes for a biology investigation" },
  { src: s14, pos: "center 40%", alt: "An instructor helping learners fill syringes and tubing", cap: "Filling syringes to test how liquid pressure moves an arm" },
  { src: s04, pos: "center 28%", alt: "Two smiling learners beside the artificial leg model they built", cap: "An artificial leg model, built and tested" },
];

function HomePage() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.pause();
      video.removeAttribute("autoplay");
    }
  }, []);

  return (
    <SiteLayout page="home">
      <section className="hub-hero">
        <video ref={videoRef} className="hub-hero__video" autoPlay muted loop playsInline poster={heroPoster} aria-hidden="true">
          <source src={heroVideo} type="video/mp4" />
        </video>
        <div className="hub-hero__veil" aria-hidden="true" />
        <div className="hub-hero__copy">
          <p className="hub-hero__eyebrow">UzoMuta STEM</p>
          <h1>Learn It. Build It. Understand It.</h1>
          <p>Hands-on STEAM learning for children in Grades K-5. Children discover what happens, how and why it happens, and how to use that knowledge to solve real problems.</p>
          <div className="hub-hero__actions">
            <Link className="register-cta register-cta--big" to="/schedule">Find a Program and Register</Link>
            <a className="hub-btn hub-btn--ghost" href="#upcoming">Upcoming programs</a>
          </div>
        </div>
      </section>

      <section className="upcoming" id="upcoming" aria-labelledby="upcoming-title">
        <div className="site-content">
          <h2 id="upcoming-title">Available and Upcoming Programs</h2>
          <p className="upcoming__intro">
            Register where enrollment is open. For programs that are not open yet, join the interest list and you will hear first.
          </p>
          <div className="upcoming__grid">
            {categories.map((c) => {
              const next = offerings.find((o) => o.category === c.slug);
              return (
                <article className="upcoming__card" key={c.slug}>
                  <span className="upcoming__badge">{next ? "Registration open" : "Coming soon"}</span>
                  <h3><AmpText text={c.label} /></h3>
                  <p><strong>{next ? next.title : "Dates to be announced"}</strong></p>
                  <p>{next ? `${locationLabel(next.location)}, ${next.season}` : "Bedford, Burlington, Lexington and Woburn"}</p>
                  {next ? <RegisterCta offering={next} /> : <InterestCta category={c.slug} />}
                  <Link className="text-link" to={c.path}>See all locations</Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="hub-programs" id="programs">
        <div className="site-content">
          <h2>What children explore</h2>
          <p className="formats-areas__lead">
            Every program, in every format, draws on these learning areas.
          </p>
          <div className="hub-program-grid hub-program-grid--four">
            {learningAreas.map((program) => (
              <article className="hub-program-card" key={program.slug}>
                {program.video ? (
                  <video className="program-media-video" src={program.video.src} poster={program.video.poster} autoPlay muted loop playsInline preload="metadata" aria-label="Children testing scribble bots that draw on paper" />
                ) : program.image ? (
                  <img src={program.image} alt={program.imageAlt} style={{ objectPosition: program.imagePosition }} loading="lazy" />
                ) : (
                  <div className="program-block__icon hub-program-card__icon" aria-hidden="true">⚙</div>
                )}
                <h3><AmpText text={program.name} /></h3>
                <p className="hub-program-card__line">{program.tagline}</p>
                <p>{program.summary}</p>
              </article>
            ))}
          </div>
          <p style={{ marginTop: "1.6rem" }}>
            <Link className="hub-btn" to="/schedule">See the full schedule</Link>
          </p>
        </div>
      </section>

      <CurriculumTracks note={false} />

      <section className="hub-why">
        <div className="site-content">
          <h2>Why Choose UzoMuta STEM?</h2>
          <ul className="why-grid">
            {whyChoose.map((w) => (
              <li key={w.title}>
                <strong>{w.title}</strong>
                <span>{w.copy}</span>
              </li>
            ))}
          </ul>
          <p className="why-mission">
            Our mission goes beyond STEM education. We are not simply developing future engineers. We are developing curious, creative, confident and independent thinkers.
          </p>
          <Link className="hub-btn hub-btn--light" to="/about">Learn about us</Link>
        </div>
      </section>

      <HomeHighlights />

      <section className="hub-space">
        <div className="site-content">
          <h2>In the lab and at the workbench</h2>
          <p>
            Real laboratory tools, real models and real projects, presented by the children who made them.
          </p>
          <div className="hub-space__grid">
            {labPhotos.map((photo) => (
              <figure className="hub-space__item" key={photo.src}>
                <img src={photo.src} alt={photo.alt} style={{ objectPosition: photo.pos }} loading="lazy" />
                <figcaption>{photo.cap}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <Testimonials />

      <section className="hub-join">
        <img className="hub-join__photo" src={joinImage} alt="" />
        <div className="hub-join__veil" aria-hidden="true" />
        <div className="site-content hub-join__copy">
          <h2>Join the UzoMuta STEM community</h2>
          <p>
            Find a program near you, join an interest list, plan a STEM birthday, or write to us with a question.
          </p>
          <div className="hub-hero__actions">
            <Link className="register-cta register-cta--big" to="/schedule">Find a Program and Register</Link>
            <Link className="hub-btn hub-btn--ghost" to="/contact">Contact us</Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
