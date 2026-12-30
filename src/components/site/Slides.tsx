import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import "./slides.css";

export type Slide = { src: string; alt: string; caption?: string };

/** Swipeable photo slideshow with arrows, dots and captions. Does not auto-advance. */
export function Slides({ slides, label, className = "" }: { slides: Slide[]; label: string; className?: string }) {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  const go = useCallback((i: number) => {
    const el = track.current;
    if (!el) return;
    const next = (i + slides.length) % slides.length;
    el.scrollTo({ left: next * el.clientWidth, behavior: "smooth" });
  }, [slides.length]);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const onScroll = () => setIndex(Math.round(el.scrollLeft / el.clientWidth));
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className={`slides ${className}`} role="region" aria-roledescription="carousel" aria-label={label}>
      <div
        className="slides__track"
        ref={track}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(index + 1);
          if (e.key === "ArrowLeft") go(index - 1);
        }}
      >
        {slides.map((s, i) => (
          <figure className="slides__slide" key={s.src} aria-roledescription="slide" aria-label={`${i + 1} of ${slides.length}`}>
            <img src={s.src} alt={s.alt} loading={i === 0 ? "eager" : "lazy"} />
            {s.caption ? <figcaption>{s.caption}</figcaption> : null}
          </figure>
        ))}
      </div>
      {slides.length > 1 ? (
        <>
          <button type="button" className="slides__btn slides__btn--prev" onClick={() => go(index - 1)} aria-label="Previous photo">
            <ChevronLeft aria-hidden="true" />
          </button>
          <button type="button" className="slides__btn slides__btn--next" onClick={() => go(index + 1)} aria-label="Next photo">
            <ChevronRight aria-hidden="true" />
          </button>
          <div className="slides__dots">
            {slides.map((s, i) => (
              <button type="button" key={s.src} aria-label={`Go to photo ${i + 1}`} aria-current={i === index} onClick={() => go(i)} />
            ))}
          </div>
        </>
      ) : null}
    </div>
  );
}
