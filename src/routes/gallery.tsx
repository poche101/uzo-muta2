import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";

import { PageIntro, SiteLayout, SectionHeading } from "@/components/site/SiteLayout";
import "@/components/site/program-parts.css";
import { getPublishedPosts } from "@/lib/admin.functions";
import { galleryCategories } from "@/lib/gallery-data";
import { summerVideos } from "@/components/site/summer-videos";
import { roboticsVideos } from "@/components/site/robotics-media";
import { Slides } from "@/components/site/Slides";
import "@/components/site/slides.css";
import video2026 from "@/assets/fall-2026.mp4";
import video2025 from "@/assets/fall-2025.mp4";
import video2025as from "@/assets/fall-2025-after-school.mp4";
import poster2025as from "@/assets/fall-2025-after-school-poster.jpg";
import posterEggs from "@/assets/session-eggs.jpg";
import poster2026 from "@/assets/fall-2026-3.jpg";
import introImage from "@/assets/lab-coats-trio.jpg";

const allVideos = [
  ...roboticsVideos.map((v) => ({ src: v.src, poster: v.poster, title: v.title, note: v.note })),
  ...summerVideos.map((v) => ({ src: v.src, poster: v.poster, title: v.title, note: v.note })),
  { src: video2025as, poster: poster2025as, title: "After-School Programs", note: "A session in action: lab coats, balloons and observations" },
  { src: video2025, poster: posterEggs, title: "After-School Programs", note: "Testing how an egg behaves in water" },
  { src: video2026, poster: poster2026, title: "After-School Programs", note: "Comparing results with cups of water and wooden sticks" },
];

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery | UzoMuta STEM" },
      { name: "description", content: "Photos and video of what children learned and built at UzoMuta STEM, from biomedical engineering to chemistry and design." },
      { property: "og:title", content: "Gallery | UzoMuta STEM" },
      { property: "og:description", content: "See what children learned and built." },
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
  const [cat, setCat] = useState<string>("all");
  const shown = cat === "all" ? galleryCategories : galleryCategories.filter((c) => c.id === cat);
  return (
    <SiteLayout page="gallery">
      <div className="site-content">
        <PageIntro
          eyebrow="Gallery"
          title="What children learned and built."
          description="Every photo shows a concept at work, from liquid pressure in a hydraulic arm to the structure of DNA. Browse by subject or watch the videos."
          image={{ src: introImage, alt: "Three children in lab coats and goggles" }}
        />
        <div className="gallery-tabs" role="tablist" aria-label="Gallery content">
          <button type="button" role="tab" id="tab-photos" aria-selected={tab === "photos"} aria-controls="panel-photos" onClick={() => setTab("photos")}>Photos</button>
          <button type="button" role="tab" id="tab-videos" aria-selected={tab === "videos"} aria-controls="panel-videos" onClick={() => setTab("videos")}>Videos</button>
        </div>
      </div>
      {tab === "videos" ? (
        <section className="section-block section-block--compact" id="panel-videos" role="tabpanel" aria-labelledby="tab-videos">
          <div className="site-content">
            <SectionHeading eyebrow="Videos" title="Watch a session." description="Short clips of children testing their designs." />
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
          <section className="section-block section-block--compact">
            <div className="site-content">
              <div className="gallery-cats" role="group" aria-label="Filter by subject">
                <button type="button" aria-pressed={cat === "all"} onClick={() => setCat("all")}>All</button>
                {galleryCategories.map((c) => (
                  <button type="button" key={c.id} aria-pressed={cat === c.id} onClick={() => setCat(c.id)}>{c.title}</button>
                ))}
              </div>
            </div>
          </section>
          {posts.length > 0 && cat === "all" ? (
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
          <section className="section-block section-block--compact">
            <div className="site-content">
              {shown.map((c) => (
                <div className="gallery-cat" key={c.id} id={c.id}>
                  <SectionHeading eyebrow="Gallery" title={c.title} />
                  <p className="gallery-cat__intro">{c.intro}</p>
                  {c.slides && c.photos.length > 0 ? (
                    <div className="gallery-slides">
                      <Slides slides={c.photos} label={`${c.title} photos`} />
                    </div>
                  ) : c.photos.length > 0 ? (
                    <div className="photo-grid photo-grid--portrait">
                      {c.photos.map((item) => (
                        <figure className="photo-tile" key={item.src}>
                          <img src={item.src} alt={item.alt} loading="lazy" />
                          <figcaption>{item.caption}</figcaption>
                        </figure>
                      ))}
                    </div>
                  ) : (
                    <p><strong>Photos coming soon.</strong></p>
                  )}
                </div>
              ))}
            </div>
          </section>
        </div>
      )}
    </SiteLayout>
  );
}
