import { useEffect, useRef } from "react";

import { testimonials } from "@/lib/site-data";

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

export function Testimonials() {
  const rootRef = useRef<HTMLElement>(null);
  const items = testimonials.filter((item) => item.published);

  // Reveal the heading and each card as it scrolls into view.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const targets = Array.from(root.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (typeof IntersectionObserver === "undefined") {
      targets.forEach((el) => el.setAttribute("data-visible", "true"));
      return;
    }
    root.setAttribute("data-armed", "true");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-visible", "true");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.18, rootMargin: "0px 0px -6% 0px" },
    );
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [items.length]);

  if (items.length === 0) return null;

  return (
    <section className="testimonials" ref={rootRef} aria-labelledby="testimonials-title">
      <div className="testimonials__backdrop" aria-hidden="true">
        <span className="testimonials__orb testimonials__orb--one" />
        <span className="testimonials__orb testimonials__orb--two" />
        <span className="testimonials__orb testimonials__orb--three" />
        <span className="testimonials__ring testimonials__ring--one" />
        <span className="testimonials__ring testimonials__ring--two" />
        <span className="testimonials__grain" />
      </div>

      <div className="site-content testimonials__inner">
        <header className="testimonials__header" data-reveal>
          <p className="testimonials__eyebrow">Testimonials</p>
          <h2 id="testimonials-title">What families say</h2>
          <span className="testimonials__rule" aria-hidden="true" />
          <p className="testimonials__intro">
            Parents share what learning with Uzo Muta STEM looks like from their side of the table.
          </p>
        </header>

        <div className="testimonials__grid">
          {items.map((item, index) => (
            <figure
              className="testimonial"
              data-reveal
              key={`${item.name}-${item.quote.slice(0, 24)}`}
              style={{ ["--i" as string]: index }}
            >
              <span className="testimonial__quote-mark" aria-hidden="true">
                &ldquo;
              </span>
              <blockquote>
                <p>{item.quote}</p>
              </blockquote>
              <figcaption>
                <span className="testimonial__avatar" aria-hidden="true">
                  {item.photo ? <img src={item.photo} alt="" loading="lazy" /> : initials(item.name)}
                </span>
                <span className="testimonial__who">
                  <strong>{item.name}</strong>
                  <span>{item.role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
