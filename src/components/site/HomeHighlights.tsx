import { Link } from "@tanstack/react-router";

import "./home-highlights.css";
import { summerVideos } from "./summer-videos";

export function HomeHighlights() {
  return (
    <section className="home-highlights" aria-labelledby="home-highlights-title">
      <div className="site-content">
        <p className="home-highlights__eyebrow">See it in action</p>
        <h2 id="home-highlights-title">Watch learners build, test and try again</h2>
        <p className="home-highlights__intro">
          A few moments from 2025 Summer: craft sticks, syringes and a lot of teamwork.
        </p>
        <div className="home-highlights__grid">
          {summerVideos.map((video) => (
            <figure className="home-highlights__video" key={video.src}>
              <video controls playsInline preload="none" poster={video.poster}>
                <source src={video.src} type="video/mp4" />
              </video>
              <figcaption>
                <strong>{video.title}</strong>
                <span>{video.note}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <Link className="hub-btn" to="/gallery">See the full gallery</Link>
      </div>
    </section>
  );
}
