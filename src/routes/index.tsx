import { useEffect, useRef } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";

import { SiteLayout } from "@/components/site/SiteLayout";
import { programs } from "@/lib/site-data";
import heroVideo from "@/assets/fall-2026.mp4";
import heroPoster from "@/assets/fall-2026-2.jpg";
import spaceOne from "@/assets/fall-2026-1.jpg";
import spaceTwo from "@/assets/summer-2025-2.jpg";
import spaceThree from "@/assets/session-bowl.jpg";
import spaceFour from "@/assets/fall-2025-3.jpg";
import spaceFive from "@/assets/summer-2025-1.jpg";
import spaceSix from "@/assets/fall-2025-4.jpg";
import joinImage from "@/assets/fall-2025-3.jpg";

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

const offerings = programs.slice(0, 6);

const spacePhotos = [
  { src: spaceOne, alt: "Two learners at a table of water cups, with an adult nearby" },
  { src: spaceTwo, alt: "Learners seated at tables during a summer session, with every face in view" },
  { src: spaceThree, alt: "An instructor pouring water while two children watch" },
  { src: spaceFour, alt: "Learners and an instructor gathered in the room, with the full group in view" },
  { src: spaceFive, alt: "Learners gathered around name cards in a summer session" },
  { src: spaceSix, alt: "An instructor welcoming learners at the start of a session" },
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
        <video
          ref={videoRef}
          className="hub-hero__video"
          autoPlay
          muted
          loop
          playsInline
          poster={heroPoster}
          aria-hidden="true"
        >
          <source src={heroVideo} type="video/mp4" />
        </video>
        <div className="hub-hero__veil" aria-hidden="true" />
        <div className="hub-hero__copy">
          <h1>Uzo Muta STEM: Path to Learn</h1>
          <p>A hands-on STEM program created to give children meaningful opportunities to explore science, technology, engineering, and innovation through doing.</p>
          <div className="hub-hero__actions">
            <Link className="hub-btn" to="/programs">See our programs</Link>
            <Link className="hub-btn hub-btn--ghost" to="/contact">Schedule a visit</Link>
          </div>
        </div>
      </section>

      <section className="hub-programs">
        <div className="site-content">
          <h2>Program Offerings</h2>
          <div className="hub-program-grid">
            {offerings.map((program) => (
              <article className="hub-program-card" key={program.slug}>
                <img src={program.image} alt={program.imageAlt} />
                <h3>{program.name}</h3>
                <p className="hub-program-card__line">{program.category}</p>
                <p>{program.summary}</p>
                <Link className="hub-btn" to={program.slug === "birthday-parties" ? "/birthday-parties" : program.slug === "after-school" || program.slug === "summer-camps" ? "/register" : "/programs"}>
                  {program.slug === "summer-camps" ? "Save My Spot" : program.slug === "after-school" ? "Join the Club" : "Learn More"}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="hub-why">
        <div className="site-content">
          <h2>Why choose Uzo Muta STEM</h2>
          <p>
            Uzo Muta means “Path to Learn.” Sessions start with a question learners can test, then give them time to build, notice what happened, and try again.
          </p>
          <p>
            Children come to Uzo Muta to make — ideas, confidence, curiosity, and a clearer sense of what they can figure out next.
          </p>
          <Link className="hub-btn hub-btn--light" to="/about">Learn about us</Link>
        </div>
      </section>

      <section className="hub-space">
        <div className="site-content">
          <h2>A room built for hands-on learning</h2>
          <p>
            Workshops, after-school sessions, and special visits give young makers a table, a question, and time to see an idea through.
          </p>
          <div className="hub-space__grid">
            {spacePhotos.map((photo) => (
              <img key={photo.src} src={photo.src} alt={photo.alt} />
            ))}
          </div>
        </div>
      </section>

      <section className="hub-join">
        <img src={joinImage} alt="" />
        <div className="hub-join__veil" aria-hidden="true" />
        <div className="site-content hub-join__copy">
          <h2>Join the Uzo Muta community</h2>
          <p>
            Register for a program, plan a birthday celebration, or write with a question about a group, a school visit, or a session.
          </p>
          <div className="hub-hero__actions">
            <Link className="hub-btn" to="/register">Register</Link>
            <Link className="hub-btn hub-btn--ghost" to="/contact">Contact us</Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
