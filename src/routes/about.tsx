import { createFileRoute } from "@tanstack/react-router";

import "@/components/site/about.css";
import { ActionLink, PageIntro, SiteLayout, SectionHeading } from "@/components/site/SiteLayout";
import discoveryImage from "@/assets/session-bowl.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About UzoMuta STEM | Learn It. Build It. Understand It." },
      { name: "description", content: "UzoMuta STEM is a hands-on STEAM program for children in Grades K-5 that connects scientific knowledge to real-world problem solving through experiments, robotics, engineering and project-based missions." },
      { property: "og:title", content: "About UzoMuta STEM | Learn It. Build It. Understand It." },
      { property: "og:description", content: "A hands-on, predominantly screen-free STEAM program where children learn what happens, how and why it happens, and how to apply it." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

const lifeSkills = ["Creativity", "Critical thinking", "Collaboration", "Leadership", "Communication", "Adaptability", "Perseverance"];

const earlyHighlights = [
  "Surface tension with soap-powered boats",
  "Density with colorful liquid towers",
  "Chemical reactions between substances",
  "Building electrical circuits",
  "Constructing simple robots",
  "Designing motorized creations",
];

const roboticsParts = ["Batteries", "Circuits", "Switches", "Motors", "Mechanical components"];

const missions = [
  {
    name: "Biomedical engineering",
    text: "Students were introduced to human anatomy, biomechanics, mechanical systems and engineering design through the development of artificial limbs.",
  },
  {
    name: "Mission Storm",
    text: "Civil engineering explored through structural engineering, renewable energy, electrical engineering, coding, architecture, urban planning, mathematical reasoning and resource management.",
  },
];

const areas = ["Chemistry", "Biomedical engineering", "Biotechnology", "Civil engineering", "Mechanical engineering", "Chemical engineering", "Robotics", "Automation", "Electrical engineering"];

const projectFlow = [
  "Identify problems",
  "Evaluate design constraints",
  "Select materials",
  "Develop prototypes",
  "Conduct experiments",
  "Analyze results",
  "Troubleshoot failures",
  "Refine solutions",
];

function AboutPage() {
  return (
    <SiteLayout page="about">
      <div className="site-content">
        <PageIntro
          eyebrow="About UzoMuta STEM"
          title="Learn it. Build it. Understand it."
          description="UzoMuta STEM offers an innovative, hands-on STEAM learning experience that bridges the gap between scientific knowledge and real-world application. Our intentionally designed curriculum integrates science, technology, engineering, art and mathematics, encouraging children to understand not only what happens, but how and why it happens, and how they can apply that knowledge to solve problems."
        >
          <ActionLink to="/programs">Explore programs</ActionLink>
        </PageIntro>
      </div>

      <section className="section-block section-block--compact">
        <div className="site-content story-layout">
          <div className="story-copy">
            <p className="section-eyebrow">Why UzoMuta STEM</p>
            <h2>The name is the mission.</h2>
            <p>UzoMuta means “Path to Learn.” The program was created so children have a clear path from curiosity to understanding: not only seeing that something happens, but knowing how and why.</p>
            {/* TODO(client): replace with the founder's own story, credentials and reason for founding. */}
            <p><strong>Mission.</strong> Bridge the gap between scientific knowledge and real-world application through hands-on STEAM learning.</p>
            <p><strong>Vision.</strong> Children who are not just consumers of science and technology, but knowledgeable, curious and creative contributors to the world around them.</p>
            <p><strong>Our instructors.</strong> Sessions are designed and led with professional scientific and engineering experience, so children learn the way practitioners actually work.</p>
          </div>
        </div>
      </section>

      <section className="section-block about-stem">
        <div className="site-content">
          <ul className="about-letters" aria-label="Science, technology, engineering, art and mathematics">
            {[
              ["S", "Science"],
              ["T", "Technology"],
              ["E", "Engineering"],
              ["A", "Art"],
              ["M", "Mathematics"],
            ].map(([letter, word]) => (
              <li key={word}>
                <span>{letter}</span>
                {word}
              </li>
            ))}
          </ul>

          <SectionHeading
            eyebrow="Who we teach"
            title="A learning path for every stage."
            description="UzoMuta means “Path to Learn.” Our programs grow with children, from first experiments to multi-week engineering missions."
          />

          <div className="about-tracks">
            <article className="track-card">
              <div className="track-card__head">
                <span className="track-card__badge">K-2</span>
                <div>
                  <h3>Grades K-2</h3>
                  <p className="track-card__sub">Scientific Exploration, Robotics and Engineering</p>
                </div>
              </div>

              <p>
                Our youngest learners build a strong foundation in scientific thinking through engaging experiments, guided investigations, introductory robotics and creative engineering challenges. Children explore concepts across chemistry, physics, biology, mathematics, technology and engineering, making connections between scientific principles and everyday experiences.
              </p>

              <h4 className="track-card__label">Possible highlights</h4>
              <ul className="chip-list">
                {earlyHighlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <h4 className="track-card__label">Introductory robotics and engineering</h4>
              <ul className="chip-list chip-list--gold">
                {roboticsParts.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p>
                Children explore how batteries, circuits, switches, motors and mechanical components work together to create movement and perform tasks. They investigate energy transfer, conductivity, forces, balance and motion while developing an understanding of the scientific principles that power their creations.
              </p>

              <div className="track-card__callout">
                <strong>What children learn to do</strong>
                <p>
                  Children learn to ask meaningful questions, formulate predictions, investigate cause and effect, recognize patterns, compare observations and draw conclusions. Through hands-on construction and robotics activities, they also develop foundational engineering skills by designing, building, testing, troubleshooting and improving their creations.
                </p>
              </div>
            </article>

            <article className="track-card">
              <div className="track-card__head">
                <span className="track-card__badge">3-5</span>
                <div>
                  <h3>Grades 3-5</h3>
                  <p className="track-card__sub">Immersive, Project-Based STEAM Learning</p>
                </div>
              </div>

              <p>
                Our upper elementary curriculum challenges students to think beyond individual STEM disciplines. Each program is centered around a carefully selected real-world mission, with interconnected lessons, experiments, investigations and engineering challenges that progressively build toward a larger project.
              </p>

              <h4 className="track-card__label">Real-world missions</h4>
              <div className="mission-grid">
                {missions.map((mission) => (
                  <div className="mission" key={mission.name}>
                    <strong>{mission.name}</strong>
                    <p>{mission.text}</p>
                  </div>
                ))}
              </div>
              <p>
                These projects demonstrate how our curriculum extends beyond traditional STEM activities, bringing together multiple disciplines while incorporating financial literacy, decision-making, leadership, teamwork and public speaking.
              </p>

              <h4 className="track-card__label">Potential areas of exploration</h4>
              <ul className="chip-list">
                {areas.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p>
                Each new program introduces a unique mission, allowing students to explore different scientific and technological fields while applying their knowledge to meaningful challenges.
              </p>

              <div className="track-card__callout">
                <strong>How students work</strong>
                <ol className="flow-list">
                  {projectFlow.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
                <p>
                  Every supporting activity is intentionally connected to the overarching project, helping students understand how different scientific and engineering principles work together.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section-block forest-band about-difference-band">
        <div className="site-content">
          <SectionHeading
            eyebrow="The UzoMuta difference"
            title="Understanding, not just activities."
            description="What distinguishes UzoMuta STEM is the intentional connection between scientific understanding, practical application and independent thinking. Our curriculum is not simply a collection of experiments, robotics kits or predetermined building projects. Each activity has specific learning objectives that encourage children to investigate, question, reason, create and innovate."
          />
          <div className="about-difference">
            <div>
              <h3>Technical learning plus essential life skills</h3>
              <ul className="skill-chips">
                {lifeSkills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </div>
            <p>
              Our program emphasizes hands-on, predominantly screen-free learning through physical experimentation, robotics, construction, collaborative discussions, creative design and active problem-solving. We incorporate technology purposefully to support specific learning objectives.
            </p>
          </div>
          <blockquote className="about-measure">
            <p>
              We don’t measure success by whether an experiment works, a robot moves or a project is completed. We measure it by a child’s ability to explain what they have learned, understand the principles behind their creations and confidently apply that knowledge to new challenges.
            </p>
          </blockquote>
        </div>
      </section>

      <section className="section-block">
        <div className="site-content story-layout">
          <div className="story-copy">
            <p className="section-eyebrow">Our goal</p>
            <h2>Contributors, not just consumers.</h2>
            <p>Our ultimate goal is to develop children who are not just consumers of science and technology, but knowledgeable, curious and creative contributors to the world around them.</p>
            <p><strong>No prior STEM experience is required.</strong> Just bring curiosity, imagination and a willingness to explore!</p>
            <div className="about-cta">
              <ActionLink to="/register">Register</ActionLink>
              <ActionLink to="/contact" variant="outline">Talk with us</ActionLink>
            </div>
          </div>
          <div className="story-image"><img src={discoveryImage} alt="An instructor pouring water while two children watch" loading="lazy" /></div>
        </div>
      </section>
    </SiteLayout>
  );
}
