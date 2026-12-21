import { createFileRoute } from "@tanstack/react-router";

import { PageIntro, SiteLayout, SectionHeading } from "@/components/site/SiteLayout";
import { getPublishedPosts } from "@/lib/admin.functions";
import video2026 from "@/assets/fall-2026.mp4";
import photo2026a from "@/assets/fall-2026-1.jpg";
import photo2026b from "@/assets/fall-2026-2.jpg";
import photo2026c from "@/assets/fall-2026-3.jpg";
import photo2026d from "@/assets/fall-2026-4.jpg";
import video2025 from "@/assets/fall-2025.mp4";
import photo2025a from "@/assets/fall-2025-4.jpg";
import photo2025b from "@/assets/fall-2025-5.jpg";
import photo2025c from "@/assets/session-eggs.jpg";
import photo2025d from "@/assets/session-bowl.jpg";
import summerA from "@/assets/summer-2025-1.jpg";
import summerB from "@/assets/summer-2025-2.jpg";
import summerC from "@/assets/summer-2025-3.jpg";
import summerD from "@/assets/summer-2025-4.jpg";
import summerE from "@/assets/summer-2025-5.jpg";

const fall2026 = [
  { src: photo2026a, alt: "Two learners at a table of water cups, with an adult nearby", caption: "Setting up the cups" },
  { src: photo2026b, alt: "A group of children around a table working with cups of water and wooden sticks", caption: "Working through the task together" },
  { src: photo2026c, alt: "Children leaning over cups of water and testing wooden sticks", caption: "Testing an idea at the table" },
  { src: photo2026d, alt: "Two boys comparing cups of water and holding wooden sticks", caption: "Comparing what happens next" },
];

const summer2025 = [
  { src: summerA, alt: "Children seated at long tables with name cards during a summer session", caption: "Gathered at the tables" },
  { src: summerB, alt: "Learners listening during a summer session in a classroom", caption: "Following along together" },
  { src: summerC, alt: "A group facing a whiteboard during a summer science lesson", caption: "Looking at the lesson on the board" },
  { src: summerD, alt: "A gloved hand holding a tray of yellow and blue samples", caption: "A tray of colored samples" },
  { src: summerE, alt: "A sample tray with yellow wells and a dark pattern", caption: "A pattern in the wells" },
];

const fall2025 = [
  { src: photo2025a, alt: "An instructor welcoming learners at the start of a session", caption: "Starting the session" },
  { src: photo2025b, alt: "Learners listening at the start of an after-school session", caption: "Listening for the next step" },
  { src: photo2025c, alt: "Cups of water holding eggs during a hands-on test", caption: "Testing what an egg does" },
  { src: photo2025d, alt: "An instructor pouring water while two children watch", caption: "Pouring and watching" },
];

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "After School Gallery | Uzo Muta STEM" },
      { name: "description", content: "Photos and video from Uzo Muta STEM’s after-school sessions and 2025 Summer." },
      { property: "og:title", content: "After School Gallery | Uzo Muta STEM" },
      { property: "og:description", content: "A look at learners trying hands-on challenges together." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: () => getPublishedPosts(),
  component: GalleryPage,
});

function GalleryPage() {
  const { posts } = Route.useLoaderData();
  return (
    <SiteLayout page="gallery">
      <div className="site-content">
        <PageIntro
          eyebrow="After school"
          title="A table, a question, and time to try."
          description="Photos and video from Fall After School and 2025 Summer. Browse them to see what a session looks like, from the materials on the table to how learners test an idea and watch what changes."
          image={{ src: photo2026b, alt: "Children gathered around a table for a water activity" }}
        />
      </div>
      {posts.length > 0 ? (
        <section className="section-block section-block--compact" id="studio-posts">
          <div className="site-content">
            <SectionHeading eyebrow="From the studio" title="New notes and photos." />
            <div className="photo-grid">
              {posts.map((post) => (
                <figure className="photo-tile studio-post" key={post.id}>
                  {post.image_path ? <img src={`/media/${post.image_path}`} alt="" /> : null}
                  <figcaption>
                    <strong>{post.title}</strong>
                    {post.body}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      ) : null}
      <section className="section-block section-block--compact" id="fall-2026">
        <div className="site-content">
          <SectionHeading eyebrow="2026 Fall After School" title="Cups, sticks, and a closer look." description="Learners set out cups of water, tested wooden sticks, compared the results, and talked about what changed." />
          <figure className="session-video">
            <video controls playsInline preload="metadata" poster={photo2026c}>
              <source src={video2026} type="video/mp4" />
            </video>
            <figcaption>2026 Fall After School</figcaption>
          </figure>
          <div className="photo-grid">
            {fall2026.map((item) => (
              <figure className="photo-tile" key={item.caption}>
                <img src={item.src} alt={item.alt} loading="lazy" />
                <figcaption>{item.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
      <section className="section-block section-block--compact" id="summer-2025">
        <div className="site-content">
          <SectionHeading eyebrow="2025 Summer" title="A classroom full of questions." description="Learners sat with name cards, followed the lesson together, and examined colored samples in a tray." />
          <div className="photo-grid">
            {summer2025.map((item) => (
              <figure className="photo-tile" key={item.caption}>
                <img src={item.src} alt={item.alt} loading="lazy" />
                <figcaption>{item.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
      <section className="section-block section-block--compact" id="fall-2025">
        <div className="site-content">
          <SectionHeading eyebrow="2025 Fall After School" title="The same kind of afternoon, a year earlier." description="Learners started the session together, tested eggs in water, and watched an instructor pour while they looked closely." />
          <figure className="session-video">
            <video controls playsInline preload="metadata" poster={photo2025c}>
              <source src={video2025} type="video/mp4" />
            </video>
            <figcaption>2025 Fall After School</figcaption>
          </figure>
          <div className="photo-grid">
            {fall2025.map((item) => (
              <figure className="photo-tile" key={item.caption}>
                <img src={item.src} alt={item.alt} loading="lazy" />
                <figcaption>{item.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
