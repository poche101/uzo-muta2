import { useEffect, useState, type ReactNode } from "react";
import { ArrowRight, CalendarDays, CircleHelp, ClipboardPen, Compass, Facebook, FlaskConical, Images, Instagram, Mail, Menu, PartyPopper, X } from "lucide-react";
import { Link } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import logoUrl from "@/assets/uzomuta-logo.png";

export type SitePage = "home" | "about" | "programs" | "birthday" | "events" | "gallery" | "learning" | "contact" | "faq" | "register";
export type SitePath = "/" | "/about" | "/programs" | "/birthday-parties" | "/events" | "/gallery" | "/learning" | "/contact" | "/faq" | "/register";

const navigation: { label: string; to: SitePath; page: SitePage }[] = [
  { label: "About", to: "/about", page: "about" },
  { label: "Programs", to: "/programs", page: "programs" },
  { label: "Birthday parties", to: "/birthday-parties", page: "birthday" },
  { label: "Events", to: "/events", page: "events" },
  { label: "Gallery", to: "/gallery", page: "gallery" },
  { label: "Learning", to: "/learning", page: "learning" },
  { label: "Contact", to: "/contact", page: "contact" },
];

export function ActionLink({
  to,
  children,
  variant = "default",
}: {
  to: SitePath;
  children: ReactNode;
  variant?: "default" | "outline" | "secondary";
}) {
  return (
    <Button asChild variant={variant} size="lg">
      <Link to={to}>
        {children}
        <ArrowRight aria-hidden="true" />
      </Link>
    </Button>
  );
}

export function PageIntro({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  image?: { src: string; alt: string };
  children?: ReactNode;
}) {
  return (
    <section className="page-hero">
      <span className="page-hero__arc" aria-hidden="true" />
      <span className="page-hero__arc page-hero__arc--inner" aria-hidden="true" />
      <nav className="page-hero__crumb" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{eyebrow}</span>
      </nav>
      <h1>{title}</h1>
      <p className="page-hero__description">{description}</p>
      {children ? <div className="page-hero__actions">{children}</div> : null}
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="section-heading">
      <div className="section-heading__copy">
        <p className="section-eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
        {description ? <p>{description}</p> : null}
      </div>
      {action}
    </div>
  );
}

export function SiteLoader() {
  const [phase, setPhase] = useState<"show" | "leave" | "gone">("show");

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hold = window.setTimeout(() => setPhase("leave"), reduce ? 280 : 1200);
    const gone = window.setTimeout(() => setPhase("gone"), reduce ? 420 : 1900);
    return () => {
      window.clearTimeout(hold);
      window.clearTimeout(gone);
    };
  }, []);

  if (phase === "gone") return null;

  return (
    <div className="site-loader" data-phase={phase} role="status" aria-live="polite">
      <div className="site-loader__mark">
        <div className="site-loader__stage">
          <span className="site-loader__ring" aria-hidden="true" />
          <span className="site-loader__ring site-loader__ring--inner" aria-hidden="true" />
          <img src={logoUrl} alt="" />
        </div>
        <span className="site-loader__track" aria-hidden="true"><span /></span>
      </div>
      <span className="sr-only">Loading Uzo Muta STEM</span>
    </div>
  );
}

export function SiteLayout({ page, children }: { page: SitePage; children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="site-header__inner">
          <Link className="site-logo" to="/" aria-label="Uzo Muta STEM home" onClick={() => setMenuOpen(false)}>
            <span className="site-logo__image">
              <img src={logoUrl} alt="Uzo Muta STEM" />
            </span>
          </Link>

          <nav className="site-nav__desktop" aria-label="Primary navigation">
            <div className="site-nav__links">
              {navigation.map((item) => (
                <Link
                  key={item.to}
                  className="site-nav__link"
                  to={item.to}
                  aria-current={page === item.page ? "page" : undefined}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </nav>

          <Button className="site-header__cta" asChild size="sm">
            <Link to="/register">Register <ArrowRight aria-hidden="true" /></Link>
          </Button>

          <Button
            className="site-mobile-trigger"
            type="button"
            variant="outline"
            size="icon"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Button>
        </div>
        <nav className="site-mobile-menu" data-open={menuOpen} aria-label="Mobile navigation">
          {navigation.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              aria-current={page === item.page ? "page" : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <div className="site-mobile-menu__cta">
            <Button asChild className="w-full">
              <Link to="/register" onClick={() => setMenuOpen(false)}>Register <ArrowRight aria-hidden="true" /></Link>
            </Button>
          </div>
        </nav>
      </header>

      <div className="site-announce">
        <p>Hands-on STEM sessions for curious learners. <Link to="/register">Register</Link></p>
      </div>

      <main className="site-main">{children}</main>

      <footer className="site-footer">
        <div className="site-footer__inner">
          <div className="site-footer__brand">
            <Link className="site-logo" to="/" aria-label="Uzo Muta STEM home">
              <span className="site-logo__image">
                <img src={logoUrl} alt="Uzo Muta STEM" />
              </span>
            </Link>
            <p>Uzo Muta STEM: hands-on science, technology, engineering, and math for ages 5-12.</p>
          </div>
          <div className="site-footer__column">
            <h2>Explore</h2>
            <ul>
              <li><Link to="/about"><Compass aria-hidden="true" /> About us</Link></li>
              <li><Link to="/programs"><FlaskConical aria-hidden="true" /> Programs</Link></li>
              <li><Link to="/events"><CalendarDays aria-hidden="true" /> Events & activities</Link></li>
              <li><Link to="/gallery"><Images aria-hidden="true" /> Gallery</Link></li>
            </ul>
          </div>
          <div className="site-footer__column">
            <h2>Get started</h2>
            <ul>
              <li><Link to="/register"><ClipboardPen aria-hidden="true" /> Registration</Link></li>
              <li><Link to="/birthday-parties"><PartyPopper aria-hidden="true" /> Birthday parties</Link></li>
              <li><Link to="/faq"><CircleHelp aria-hidden="true" /> FAQs</Link></li>
              <li><Link to="/contact"><Mail aria-hidden="true" /> Contact</Link></li>
            </ul>
          </div>
          <div className="site-footer__column">
            <h2>Say hello</h2>
            <ul>
              <li><a href="mailto:admin@uzomuta.com"><Mail aria-hidden="true" /> admin@uzomuta.com</a></li>
            </ul>
            <div className="site-footer__social">
              <a href="https://www.instagram.com/uzomutastemprogram" target="_blank" rel="noreferrer">
                <Instagram aria-hidden="true" /> Instagram
              </a>
              <a href="mailto:admin@uzomuta.com">
                <Mail aria-hidden="true" /> Email
              </a>
              <span role="img" aria-label="Facebook · Uzo Muta STEM">
                <Facebook aria-hidden="true" />
              </span>
            </div>
          </div>
          <div className="site-footer__bottom">
            <p>© Uzo Muta STEM</p>
            <p>Curiosity, creativity and learning by doing.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}