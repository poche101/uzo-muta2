import { useEffect, useRef } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";

import { SiteLayout } from "@/components/site/SiteLayout";
import { Testimonials } from "@/components/site/Testimonials";
import { HomeHighlights } from "@/components/site/HomeHighlights";
import { AmpText, RegisterButton } from "@/components/site/program-parts";
import "@/components/site/program-parts.css";
import { learningAreas, learningOutcomes, programFormats, upcomingPrograms } from "@/lib/site-data";
import heroVideo from "@/assets/hero-montage.mp4";
import heroPoster from "@/assets/hero-montage-poster.jpg";
import doorPhoto from "@/assets/lab-coats-door.jpg";
import dnaModel from "@/assets/bio-dna-model.jpg";
import s13 from "@/assets/summer-2025-s25-13.jpg";
import nucleic from "@/assets/bio-nucleic-lesson.jpg";
import petri from "@/assets/lab-petri-dishes.jpg";
import s05 from "@/assets/summer-2025-s25-05.jpg";
import s14 from "@/assets/summer-2025-s25-14.jpg";
import dnaPoster from "@/assets/bio-dna-poster.jpg";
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

const labPhotos = [
  { src: doorPhoto, pos: "center 30%", alt: "Five children in lab coats and goggles at the door of a laboratory", cap: "Lab coats and goggles: working like scientists" },
  { src: dnaModel, pos: "center 30%", alt: "A girl holding a bead model of DNA", cap: "Modeling the structure of DNA" },
  { src: s13, pos: "center 45%", alt: "Learners and an instructor building at a table beneath a screen showing a build guide", cap: "Following a design guide to build a model" },
  { src: nucleic, pos: "center 40%", alt: "An instructor with a guitar in front of a nucleic acid whiteboard lesson", cap: "Learning how DNA stores information" },
  { src: petri, pos: "center 50%", alt: "Labelled petri dishes set out for an investigation", cap: "Labelled petri dishes for a biology investigation" },
  { src: s05, pos: "center 58%", alt: "An instructor and a group of learners gathered around a table", cap: "Hearing the challenge before the build begins" },
  { src: s14, pos: "center 40%", alt: "An instructor helping learners fill syringes and tubing", cap: "Filling syringes to test how liquid pressure moves an arm" },
  { src: dnaPoster, pos: "center 30%", alt: "A girl standing in front of a DNA poster she presented", cap: "Presenting what she learned about DNA" },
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
            <a className="hub-btn" href="#upcoming">Upcoming programs</a>
            <Link className="hub-btn hub-btn--ghost" to="/programs">See all programs</Link>
          </div>
        </div>
      </section>

      <section className="upcoming" id="upcoming" aria-labelledby="upcoming-title">
        <div className="site-content">
          <h2 id="upcoming-title">Upcoming Programs</h2>
          <p className="upcoming__intro">
            Registration details are posted here as soon as they are confirmed. Until then, join the interest list and we will contact you first.
          </p>
          <div className="upcoming__grid">
            {upcomingPrograms.map((item) => {
              const program = programFormats.find((p) => p.slug === item.slug)!;
              return (
                <article className="upcoming__card" key={item.slug}>
                  <span className="upcoming__badge">{item.status}</span>
                  <h3><AmpText text={item.name} /></h3>
                  <p><strong>{item.grades}</strong></p>
                  <p>{item.when}</p>
                  <p>{item.where}</p>
                  <RegisterButton program={program} />
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="hub-programs" id="programs">
        <div className="site-content">
          <h2>Three ways to learn with us</h2>
          <p className="formats-areas__lead">
            After-school sessions, summer camps and workshops are the formats you choose from. Inside every one of them, children explore the same learning areas below.
          </p>
          <div className="hub-program-grid">
            {programFormats.map((program) => (
              <article className="hub-program-card" key={program.slug}>
                <img src={program.image} alt={program.imageAlt} style={{ objectPosition: program.imagePosition }} loading="lazy" />
                <h3><AmpText text={program.name} /></h3>
                <p className="hub-program-card__line">{program.tagline}</p>
                <p>{program.summary}</p>
                <RegisterButton program={program} />
              </article>
            ))}
          </div>

          <h2 className="formats-areas__sub">What children explore</h2>
          <div className="hub-program-grid hub-program-grid--four">
            {learningAreas.map((program) => (
              <article className="hub-program-card" key={program.slug}>
                {program.image ? (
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
            <Link className="hub-btn" to="/programs">Program details, dates and fees</Link>
          </p>
        </div>
      </section>

      <section className="hub-why">
        <div className="site-content">
          <h2>Why choose UzoMuta STEM</h2>
          <p>
            Our curriculum bridges the gap between scientific knowledge and real-world application. Children do not only see what happens. They learn how and why it happens, then use that understanding to solve problems.
          </p>
          <p>
            Sessions are hands-on and predominantly screen-free. No prior STEM experience is required, only curiosity and a willingness to ask questions.
          </p>
          <ul className="outcomes-grid" aria-label="What children develop">
            {learningOutcomes.map((o) => (
              <li key={o.title}>
                <strong>{o.title}</strong>
                <span>{o.copy}</span>
              </li>
            ))}
          </ul>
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
            Join our interest list for the next program, plan a STEM birthday, or write to us with a question about a group or school visit.
          </p>
          <div className="hub-hero__actions">
            <Link className="hub-btn" to="/register">Join Our Interest List</Link>
            <Link className="hub-btn hub-btn--ghost" to="/contact">Contact us</Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
