import { createFileRoute } from "@tanstack/react-router";

import { ActionLink, PageIntro, SiteLayout, SectionHeading } from "@/components/site/SiteLayout";
import discoveryImage from "@/assets/session-bowl.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Uzo Muta STEM | Learn It. Build It. Understand It." },
      { name: "description", content: "Uzo Muta STEM is a hands-on STEAM program for children in Grades K-5 that connects scientific knowledge to real-world problem solving through experiments, robotics, engineering and project-based missions." },
      { property: "og:title", content: "About Uzo Muta STEM | Learn It. Build It. Understand It." },
      { property: "og:description", content: "A hands-on, predominantly screen-free STEAM program where children learn what happens, how and why it happens, and how to apply it." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

const lifeSkills = ["Creativity", "Critical thinking", "Collaboration", "Leadership", "Communication", "Adaptability", "Perseverance"];

function AboutPage() {
  return (
    <SiteLayout page="about">
      <div className="site-content">
        <PageIntro
          eyebrow="About Uzo Muta STEM"
          title="Learn it. Build it. Understand it."
          description="Uzo Muta STEM offers an innovative, hands-on STEAM learning experience that bridges the gap between scientific knowledge and real-world application. Our intentionally designed curriculum integrates science, technology, engineering, art and mathematics, encouraging children to understand not only what happens, but how and why it happens, and how they can apply that knowledge to solve problems."
        >
          <ActionLink to="/programs">Explore programs</ActionLink>
        </PageIntro>
      </div>

      <section className="section-block">
        <div className="site-content">
          <SectionHeading
            eyebrow="Who we teach"
            title="A learning path for every stage."
            description="Uzo Muta means “Path to Learn.” Our programs grow with children, from first experiments to multi-week engineering missions."
          />
          <div className="about-tracks">
            <article className="track-card">
              <span className="track-card__badge">K-2</span>
              <h3>Grades K-2</h3>
              <p className="track-card__sub">Scientific Exploration, Robotics and Engineering</p>
              <p>
                Our youngest learners build a strong foundation in scientific thinking through engaging experiments, guided investigations, introductory robotics and creative engineering challenges. Children explore concepts across chemistry, physics, biology, mathematics, technology and engineering, making connections between scientific principles and everyday experiences.
              </p>
              <p>
                Possible highlights include investigating surface tension through soap-powered boats, exploring density through colorful liquid towers, discovering how substances interact during chemical reactions, building electrical circuits, constructing simple robots and designing motorized creations.
              </p>
              <p>
                Through introductory robotics and engineering, children explore how batteries, circuits, switches, motors and mechanical components work together to create movement and perform tasks. They investigate energy transfer, conductivity, forces, balance and motion while developing an understanding of the scientific principles that power their creations.
              </p>
              <p>
                Children learn to ask meaningful questions, formulate predictions, investigate cause and effect, recognize patterns, compare observations and draw conclusions. Through hands-on construction and robotics activities, they also develop foundational engineering skills by designing, building, testing, troubleshooting and improving their creations.
              </p>
            </article>

            <article className="track-card">
              <span className="track-card__badge">3-5</span>
              <h3>Grades 3-5</h3>
              <p className="track-card__sub">Multidisciplinary, Project-Based Learning</p>
              <p>
                Our upper elementary curriculum challenges students to think beyond individual STEM disciplines. Each program is centered around a carefully selected real-world mission, with interconnected lessons, experiments, investigations and engineering challenges that progressively build toward a larger project.
              </p>
              <p>
                For example, our biomedical engineering program introduced students to human anatomy, biomechanics, mechanical systems and engineering design through the development of artificial limbs. Our Mission Storm program explored civil engineering through a multidisciplinary approach that incorporated structural engineering, renewable energy, electrical engineering, coding, architecture, urban planning, mathematical reasoning and resource management.
              </p>
              <p>
                These projects demonstrate how our curriculum extends beyond traditional STEM activities, bringing together multiple disciplines while incorporating financial literacy, decision-making, leadership, teamwork and public speaking.
              </p>
              <p>
                Each new program introduces a unique mission, allowing students to explore different scientific and technological fields while applying their knowledge to meaningful challenges. Potential areas of exploration include chemistry, biomedical engineering, biotechnology, civil engineering, mechanical engineering, chemical engineering, robotics, automation and electrical engineering.
              </p>
              <p>
                Students learn to identify problems, evaluate design constraints, select materials, develop prototypes, conduct experiments, analyze results, troubleshoot failures and refine their solutions. Every supporting activity is intentionally connected to the overarching project, helping students understand how different scientific and engineering principles work together.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section-block forest-band">
        <div className="site-content">
          <SectionHeading
            eyebrow="The Uzo Muta difference"
            title="Understanding, not just activities."
            description="What distinguishes Uzo Muta STEM is the intentional connection between scientific understanding, practical application and independent thinking. Our curriculum is not simply a collection of experiments, robotics kits or predetermined building projects. Each activity has specific learning objectives that encourage children to investigate, question, reason, create and innovate."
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
