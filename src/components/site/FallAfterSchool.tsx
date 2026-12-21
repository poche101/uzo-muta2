import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

import video from "@/assets/fall-2025-after-school.mp4";
import poster from "@/assets/fall-2025-after-school-poster.jpg";
import p1 from "@/assets/fall-2025-as-1.jpg";
import p2 from "@/assets/fall-2025-as-2.jpg";
import p3 from "@/assets/fall-2025-as-3.jpg";
import p4 from "@/assets/fall-2025-as-4.jpg";
import p5 from "@/assets/fall-2025-as-5.jpg";
import p6 from "@/assets/fall-2025-as-6.jpg";
import p7 from "@/assets/fall-2025-as-7.jpg";
import p8 from "@/assets/fall-2025-as-8.jpg";
import p9 from "@/assets/fall-2025-as-9.jpg";
import p10 from "@/assets/fall-2025-as-10.jpg";

const photos = [
  { src: p2, alt: "Learners in lab coats building with balloons and paper at a shared table" },
  { src: p3, alt: "A learner holding a balloon, with her hair lifting toward it" },
  { src: p6, alt: "An instructor talking with learners seated at newspaper-covered tables" },
  { src: p4, alt: "Learners in paper-strip headbands writing on question sheets" },
  { src: p1, alt: "Learners in lab coats moving around the room with balloons while others build at tables" },
  { src: p9, alt: "A learner holding up a drawing made with brown liquid on white paper" },
  { src: p8, alt: "An instructor explaining an idea to learners at their tables" },
  { src: p5, alt: "Two groups of learners writing at tables across the room" },
  { src: p7, alt: "An instructor leading a discussion with learners seated around the room" },
  { src: p10, alt: "Learners' drawings laid out on a table, including one that reads UZO MUTA" },
];

export function FallAfterSchool() {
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
    <section className="fall-showcase" aria-labelledby="fall-showcase-title">
      <div className="site-content">
        <p className="fall-showcase__eyebrow">2025 Fall After School</p>
        <h2 id="fall-showcase-title">A season of hands-on learning</h2>
        <p className="fall-showcase__intro">
          Photos and video from our Fall After School sessions: learners in lab coats building with balloons and paper, writing up what they noticed, and talking ideas through with their instructor.
        </p>

        <div className="fall-showcase__layout">
          <figure className="fall-showcase__video">
            <video controls playsInline preload="metadata" poster={poster}>
              <source src={video} type="video/mp4" />
            </video>
            <figcaption>Watch a session in action</figcaption>
          </figure>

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
