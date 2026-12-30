import { createFileRoute } from "@tanstack/react-router";

import "@/components/site/program-parts.css";
import { InquiryForm } from "@/components/site/LeadForms";
import { PageIntro, SectionHeading, SiteLayout } from "@/components/site/SiteLayout";
import doorPhoto from "@/assets/lab-coats-door.jpg";
import pixelPhoto from "@/assets/lab-pixel-art.jpg";
import { Slides } from "@/components/site/Slides";
import "@/components/site/slides.css";
import { scribbleBotSlides } from "@/lib/site-data";
import legPhoto from "@/assets/summer-2025-s25-04.jpg";
import dnaModel from "@/assets/bio-dna-model.jpg";
import hydraulic from "@/assets/summer-2025-s25-11.jpg";

export const Route = createFileRoute("/birthday-parties")({
  head: () => ({
    meta: [
      { title: "STEM Birthday Parties | UzoMuta STEM" },
      { name: "description", content: "Hands-on STEM birthday parties for children ages 5-12: Mad Scientists, Robotics Adventure and Engineering Challenge themes, led by an instructor, with all materials provided." },
      { property: "og:title", content: "STEM Birthday Parties | UzoMuta STEM" },
      { property: "og:description", content: "A birthday party where children experiment, build and discover." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: BirthdayPage,
});

/*
 * EDIT HERE. Leave a value empty ("") and the page shows "Shared when you inquire".
 */
const partyFacts = {
  ages: "Ages 5-12 (Grades K-5)",
  duration: "",
  groupSize: "",
  startingPrice: "",
  provided: "All experiment and building materials, and an instructor to lead the activity.",
};

const themes = [
  {
    name: "Mad Scientists",
    img: doorPhoto,
    alt: "Children in lab coats and goggles at a laboratory door",
    text: "Children put on lab coats and goggles and work like real scientists.",
    activities: ["Measure and mix colored liquids with pipettes", "Make a picture from tiny drops on a well plate", "Observe reactions and explain what happened"],
    photo2: pixelPhoto,
    alt2: "A smiley face made of colored liquid on a well plate",
  },
  {
    name: "Robotics Adventure",
    img: null,
    alt: "",
    text: "Children build a robot that moves and learn what makes it go.",
    activities: ["Build a scribble bot from a cup, a battery, a motor and markers", "Watch it draw and see how the motor makes it move", "Change the design and compare the drawings"],
    photo2: null,
    alt2: "",
  },
  {
    name: "Engineering Challenge",
    img: hydraulic,
    alt: "Two children building a hydraulic arm with craft sticks and syringes",
    text: "Teams get a challenge, design a solution and test it.",
    activities: ["Build a working hydraulic arm from craft sticks and syringes", "Engineer a model leg or bridge", "Test it against the challenge and improve it"],
    photo2: legPhoto,
    alt2: "Two children beside a model leg they built",
  },
];

function BirthdayPage() {
  return (
    <SiteLayout page="birthday">
      <div className="site-content">
        <PageIntro
          eyebrow="STEM birthday parties"
          title="A birthday party where children discover something."
          description="Pick a theme and an instructor leads the activity. Children experiment, build and take home something they understand."
        />
      </div>

      <section className="section-block section-block--compact">
        <div className="site-content">
          <SectionHeading eyebrow="Party themes" title="Choose the adventure." />
          <div className="theme-grid">
            {themes.map((t) => (
              <article className="theme-card" key={t.name}>
                {t.img ? <img src={t.img} alt={t.alt} loading="lazy" /> : <Slides slides={scribbleBotSlides} label="Robotics Adventure photos" />}
                <div>
                  <h3>{t.name}</h3>
                  <p>{t.text}</p>
                  <h4>Example activities</h4>
                  <ul>{t.activities.map((a) => <li key={a}>{a}</li>)}</ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-block section-block--compact" style={{ background: "var(--brand-soft)" }}>
        <div className="site-content">
          <SectionHeading eyebrow="Party details" title="What to expect." />
          <dl className="party-facts">
            <div><dt>Suitable ages</dt><dd>{partyFacts.ages}</dd></div>
            <div><dt>Party duration</dt><dd>{partyFacts.duration || "Shared when you inquire"}</dd></div>
            <div><dt>Group size</dt><dd>{partyFacts.groupSize || "Shared when you inquire"}</dd></div>
            <div><dt>Starting price</dt><dd>{partyFacts.startingPrice || "Shared when you inquire"}</dd></div>
            <div className="party-facts__wide"><dt>Materials and equipment provided</dt><dd>{partyFacts.provided}</dd></div>
          </dl>
          <div className="photo-strip">
            {[dnaModel, legPhoto, pixelPhoto].map((src) => <img key={src} src={src} alt="" loading="lazy" />)}
          </div>
        </div>
      </section>

      <section className="section-block section-block--compact">
        <div className="site-content">
          <div className="form-layout">
            <div className="story-copy">
              <p className="section-eyebrow">Plan your party</p>
              <h2>Tell us about the day.</h2>
              <p>Share your preferred date, the child’s age, the expected group size and a theme you like. We will reply with availability and details.</p>
            </div>
            <InquiryForm birthday />
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
