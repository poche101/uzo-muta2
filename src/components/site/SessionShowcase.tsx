import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

import "./fall-showcase.css";

export type ShowcasePhoto = { src: string; alt: string };
export type ShowcaseVideo = { src: string; poster: string; caption: string };

type Props = {
  id: string;
  eyebrow: string;
  title: string;
  intro: string;
  videos: readonly ShowcaseVideo[];
  photos: readonly ShowcasePhoto[];
  alt?: boolean;
};

export function SessionShowcase({ id, eyebrow, title, intro, videos, photos, alt }: Props) {
  const [open, setOpen] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  const current = open !== null ? photos[open] : undefined;
  const close = useCallback(() => setOpen(null), []);
  const step = useCallback(
    (dir: number) => setOpen((current) => (current === null ? null : (current + dir + photos.length) % photos.length)),
    [],
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
      lastFocus.current?.focus();
    };
  }, [open, close, step]);

  return (
    <section className={alt ? "fall-showcase fall-showcase--alt" : "fall-showcase"} id={id} aria-labelledby={`${id}-title`}>
      <div className="site-content">
        <p className="fall-showcase__eyebrow">{eyebrow}</p>
        <h2 id={`${id}-title`}>{title}</h2>
        <p className="fall-showcase__intro">{intro}</p>

        <div className={videos.length > 1 ? "fall-showcase__layout fall-showcase__layout--stacked" : "fall-showcase__layout"}>
          <div className={videos.length > 1 ? "fall-showcase__videos" : "fall-showcase__video-col"}>
            {videos.map((video) => (
              <figure className="fall-showcase__video" key={video.src}>
                <video controls playsInline preload="metadata" poster={video.poster}>
                  <source src={video.src} type="video/mp4" />
                </video>
                <figcaption>{video.caption}</figcaption>
              </figure>
            ))}
          </div>

          <div className="fall-showcase__gallery">
            {photos.map((photo, index) => (
              <button
                type="button"
                className="fall-showcase__photo"
                key={photo.src}
                aria-label={`Open photo: ${photo.alt}`}
                onClick={(event) => {
                  lastFocus.current = event.currentTarget;
                  setOpen(index);
                }}
              >
                <img src={photo.src} alt="" loading="lazy" />
              </button>
            ))}
          </div>
        </div>
      </div>

      {open !== null && current ? (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Photo viewer" onClick={close}>
          <button ref={closeRef} type="button" className="lightbox__btn lightbox__close" aria-label="Close" onClick={close}>
            <X aria-hidden="true" />
          </button>
          <button
            type="button"
            className="lightbox__btn lightbox__prev"
            aria-label="Previous photo"
            onClick={(event) => {
              event.stopPropagation();
              step(-1);
            }}
          >
            <ChevronLeft aria-hidden="true" />
          </button>
          <figure className="lightbox__figure" onClick={(event) => event.stopPropagation()}>
            <img src={current.src} alt={current.alt} />
            <figcaption>
              {current.alt}
              <span>
                {open + 1} / {photos.length}
              </span>
            </figcaption>
          </figure>
          <button
            type="button"
            className="lightbox__btn lightbox__next"
            aria-label="Next photo"
            onClick={(event) => {
              event.stopPropagation();
              step(1);
            }}
          >
            <ChevronRight aria-hidden="true" />
          </button>
        </div>
      ) : null}
    </section>
  );
}
