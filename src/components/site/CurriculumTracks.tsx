import "./program-parts.css";

/** The two educational models, worded the same everywhere on the site. */
export function CurriculumTracks({ heading = true, note = true }: { heading?: boolean; note?: boolean }) {
  return (
    <section className="tracks" aria-labelledby={heading ? "tracks-title" : undefined}>
      <div className="site-content">
        {heading ? <h2 id="tracks-title">Two learning models, one goal</h2> : null}
        <div className="tracks__grid">
          <article className="tracks__card">
            <span className="tracks__badge">Grades K-2</span>
            <h3>Scientific Exploration, Robotics and Engineering</h3>
            <p>
              Children build a foundation of scientific knowledge through hands-on experiments, guided investigations, introductory robotics and creative engineering challenges.
            </p>
            <p>
              They explore chemistry, physics, biology, mathematics, technology and engineering, and learn how and why things happen.
            </p>
          </article>
          <article className="tracks__card">
            <span className="tracks__badge">Grades 3-5</span>
            <h3>Immersive, Project-Based STEAM Learning</h3>
            <p>
              Children work on one major real-world project, supported by connected scientific investigations, experiments and engineering challenges.
            </p>
            <p>
              Past projects include biomedical engineering, where children developed artificial limbs, and civil engineering through Mission Storm.
            </p>
          </article>
        </div>
        {note ? (
          <p className="tracks__note">
          Our curriculum is more than a collection of experiments or robotics kits. Every activity has a clear learning objective and asks children to investigate, question, reason, design, test, troubleshoot and innovate. We are not only developing future engineers. We are developing curious, creative, confident and independent thinkers.
        </p>
        ) : null}
      </div>
    </section>
  );
}
