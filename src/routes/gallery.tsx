import { useState } from "react";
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
import video2025as from "@/assets/fall-2025-after-school.mp4";
import poster2025as from "@/assets/fall-2025-after-school-poster.jpg";
import { summerVideos } from "@/components/site/summer-videos";
import n01 from "@/assets/summer-2025-s25-01.jpg";
import n02 from "@/assets/summer-2025-s25-02.jpg";
import n03 from "@/assets/summer-2025-s25-03.jpg";
import n04 from "@/assets/summer-2025-s25-04.jpg";
import n05 from "@/assets/summer-2025-s25-05.jpg";
import n06 from "@/assets/summer-2025-s25-06.jpg";
import n07 from "@/assets/summer-2025-s25-07.jpg";
import n08 from "@/assets/summer-2025-s25-08.jpg";
import n09 from "@/assets/summer-2025-s25-09.jpg";
import n10 from "@/assets/summer-2025-s25-10.jpg";
import n11 from "@/assets/summer-2025-s25-11.jpg";
import n12 from "@/assets/summer-2025-s25-12.jpg";
import n13 from "@/assets/summer-2025-s25-13.jpg";
import n14 from "@/assets/summer-2025-s25-14.jpg";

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

const summerBuild = [
  { src: n13, alt: "Learners and an instructor building at a table beneath a screen showing a build guide", caption: "Following the build guide" },
  { src: n07, alt: "Learners working together with test tubes, colored liquids and a knee joint model", caption: "Colored liquids in test tubes" },
  { src: n01, alt: "An instructor holding up a sample while learners lean in around a table", caption: "Looking closely at a sample" },
  { src: n11, alt: "Two learners building a model with craft sticks and syringes", caption: "Building with craft sticks" },
  { src: n09, alt: "Two learners building with craft sticks, small blocks and tubing", caption: "Small blocks, big plans" },
  { src: n03, alt: "Learners standing around a round table with their instructor", caption: "Gathered around the table" },
  { src: n05, alt: "Learners standing in a circle around a table listening to an instructor", caption: "Listening for the challenge" },
  { src: n12, alt: "Two learners building with craft sticks while an instructor watches", caption: "Hands busy, ideas flowing" },
  { src: n14, alt: "An instructor helping learners fill syringes and tubing", caption: "Filling the syringes" },
  { src: n08, alt: "An instructor lifting a craft-stick model while learners work at their tables", caption: "Showing how it moves" },
  { src: n04, alt: "Two smiling learners standing beside the leg model they built", caption: "Proud of the build" },
  { src: n06, alt: "Learners at a table with notebooks, markers and small building pieces", caption: "Notes and materials" },
  { src: n02, alt: "An instructor writing a math problem on a whiteboard while two learners watch", caption: "Working it out on the board" },
  { src: n10, alt: "A top-down view of craft sticks, a syringe and a knee joint model on a table", caption: "A view from above" },
];

const fall2025 = [
  { src: photo2025a, alt: "An instructor welcoming learners at the start of a session", caption: "Starting the session" },
  { src: photo2025b, alt: "Learners listening at the start of an after-school session", caption: "Listening for the next step" },
  { src: photo2025c, alt: "Cups of water holding eggs during a hands-on test", caption: "Testing what an egg does" },
  { src: photo2025d, alt: "An instructor pouring water while two children watch", caption: "Pouring and watching" },
];

const allVideos = [
  ...summerVideos.map((video) => ({ src: video.src, poster: video.poster, title: video.title, note: video.note })),
  { src: video2025as, poster: poster2025as, title: "2025 Fall After School", note: "Watch a session in action" },
  { src: video2025, poster: photo2025c, title: "2025 Fall After School", note: "Eggs, water and a careful pour" },
  { src: video2026, poster: photo2026c, title: "2026 Fall After School", note: "Cups, sticks and a closer look" },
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
  const [tab, setTab] = useState<"photos" | "videos">("photos");
  return (
    <SiteLayout page="gallery">
      <div className="site-content">
        <PageIntro
          eyebrow="After school"
          title="A table, a question, and time to try."
          description="Photos and video from Fall After School and 2025 Summer. Browse them to see what a session looks like, from the materials on the table to how learners test an idea and watch what changes."
          image={{ src: photo2026b, alt: "Children gathered around a table for a water activity" }}
        />
        <div className="gallery-tabs" role="tablist" aria-label="Gallery content">
          <button type="button" role="tab" id="tab-photos" aria-selected={tab === "photos"} aria-controls="panel-photos" onClick={() => setTab("photos")}>Photos</button>
          <button type="button" role="tab" id="tab-videos" aria-selected={tab === "videos"} aria-controls="panel-videos" onClick={() => setTab("videos")}>Videos</button>
        </div>
      </div>
      {tab === "videos" ? (
        <section className="section-block section-block--compact" id="panel-videos" role="tabpanel" aria-labelledby="tab-videos">
          <div className="site-content">
            <SectionHeading eyebrow="Videos" title="Watch a session." description="Short clips from 2025 Summer and our After School sessions." />
            <div className="video-grid">
              {allVideos.map((video) => (
                <figure className="session-video" key={video.src}>
                  <video controls playsInline preload="metadata" poster={video.poster}>
                    <source src={video.src} type="video/mp4" />
                  </video>
                  <figcaption>
                    <strong>{video.title}</strong>
                    <span>{video.note}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      ) : (
      <div id="panel-photos" role="tabpanel" aria-labelledby="tab-photos">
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
          <SectionHeading eyebrow="2025 Summer" title="Build it, test it, try again." description="Learners sat with name cards, built models from craft sticks and syringes, mixed colored liquids in test tubes, and worked through problems on the whiteboard." />
          <div className="photo-grid">
            {summer2025.map((item) => (
              <figure className="photo-tile" key={item.caption}>
                <img src={item.src} alt={item.alt} loading="lazy" />
                <figcaption>{item.caption}</figcaption>
              </figure>
            ))}
          </div>
          <div className="photo-grid photo-grid--portrait" style={{ marginTop: "1rem" }}>
            {summerBuild.map((item) => (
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
      </div>
      )}
    </SiteLayout>
  );
}
