import { useEffect, useState, type ReactNode } from "react";
import { ArrowRight, CalendarDays, ChevronDown, CircleHelp, ClipboardPen, Compass, Facebook, FlaskConical, Images, Instagram, Linkedin, Mail, Menu, PartyPopper, X, Youtube } from "lucide-react";
import { Link } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import logoUrl from "@/assets/uzomuta-logo.png";
import navLogoUrl from "@/assets/uzomuta-logo-transparent.png";
import { socialLinks, type SocialNetwork } from "@/lib/site-data";
import { locations, winterBanner } from "@/lib/programs-data";

export type SitePage =
  | "home" | "about" | "programs" | "birthday" | "events" | "gallery" | "learning" | "contact" | "faq" | "register"
  | "schedule" | "after-school" | "weekend" | "summer-camps" | "school-vacation" | "design-challenge" | "policies";
export type SitePath =
  | "/" | "/about" | "/programs" | "/birthday-parties" | "/events" | "/gallery" | "/learning" | "/contact" | "/faq" | "/register"
  | "/schedule" | "/after-school" | "/weekend" | "/summer-camps" | "/school-vacation" | "/design-challenge"
  | "/rules" | "/waiver" | "/privacy" | "/terms" | "/refunds";

type NavItem = { label: string; to: SitePath; page: SitePage; menu?: boolean };

const navigation: NavItem[] = [
  { label: "Home", to: "/", page: "home" },
  { label: "Schedule", to: "/schedule", page: "schedule" },
  { label: "After-School", to: "/after-school", page: "after-school", menu: true },
  { label: "Weekend", to: "/weekend", page: "weekend", menu: true },
  { label: "Summer Camps", to: "/summer-camps", page: "summer-camps", menu: true },
  { label: "School Vacation Programs", to: "/school-vacation", page: "school-vacation", menu: true },
  { label: "Design Challenge", to: "/design-challenge", page: "design-challenge" },
  { label: "Birthday Parties", to: "/birthday-parties", page: "birthday" },
  { label: "About Us", to: "/about", page: "about" },
  { label: "Gallery", to: "/gallery", page: "gallery" },
  { label: "Contact", to: "/contact", page: "contact" },
];

const socialIcons: Record<SocialNetwork, ReactNode> = {
  instagram: <Instagram aria-hidden="true" />,
  facebook: <Facebook aria-hidden="true" />,
  youtube: <Youtube aria-hidden="true" />,
  linkedin: <Linkedin aria-hidden="true" />,
  tiktok: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19.6 6.7a5.6 5.6 0 0 1-3.4-1.9A5.6 5.6 0 0 1 14.8 1h-3.5v13.4a2.9 2.9 0 1 1-2-2.8V8a6.4 6.4 0 1 0 5.5 6.3V8.8a9 9 0 0 0 5.3 1.7z" />
    </svg>
  ),
  x: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  ),
};

export function SocialLinks({ className, iconOnly = false }: { className?: string; iconOnly?: boolean }) {
  const links = socialLinks.filter((link) => link.href);
  if (links.length === 0) return null;
  return (
    <div className={className}>
      {links.map((link) => (
        <a key={link.network} href={link.href} target="_blank" rel="noreferrer" aria-label={iconOnly ? link.label : undefined} title={iconOnly ? link.label : undefined}>
          {socialIcons[link.network]}
          {iconOnly ? null : <span>{link.label}</span>}
        </a>
      ))}
    </div>
  );
}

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

const loaderWord = "UzoMuta STEM";

export function SiteLoader() {
  const [phase, setPhase] = useState<"show" | "leave" | "gone">("show");

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hold = window.setTimeout(() => setPhase("leave"), reduce ? 280 : 2300);
    const gone = window.setTimeout(() => setPhase("gone"), reduce ? 420 : 3300);
    return () => {
      window.clearTimeout(hold);
      window.clearTimeout(gone);
    };
  }, []);

  if (phase === "gone") return null;

  const flask = "M50 14V50L24 104Q18 118 34 118H86Q102 118 96 104L70 50V14";

  return (
    <div className="site-loader" data-phase={phase} role="status" aria-live="polite">
      <span className="site-loader__panel site-loader__panel--top" aria-hidden="true" />
      <span className="site-loader__panel site-loader__panel--bottom" aria-hidden="true" />

      <div className="site-loader__content">
        <div className="site-loader__stage" aria-hidden="true">
          <svg className="site-loader__svg" viewBox="-10 0 140 140" fill="none">
            <defs>
              <clipPath id="loader-flask">
                <path d={`${flask}Z`} />
              </clipPath>
              <linearGradient id="loader-liquid" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="oklch(0.9 0.15 95)" />
                <stop offset="1" stopColor="oklch(0.74 0.15 85)" />
              </linearGradient>
            </defs>

            <g className="site-loader__orbit" transform="rotate(-24 60 74)">
              <ellipse cx="60" cy="74" rx="64" ry="20" />
              <circle r="3.2">
                <animateMotion dur="2.6s" repeatCount="indefinite" path="M-4 74a64 20 0 1 0 128 0a64 20 0 1 0 -128 0" />
              </circle>
            </g>
            <g className="site-loader__orbit site-loader__orbit--b" transform="rotate(34 60 74)">
              <ellipse cx="60" cy="74" rx="64" ry="20" />
              <circle r="2.6">
                <animateMotion dur="3.4s" repeatCount="indefinite" path="M124 74a64 20 0 1 0 -128 0a64 20 0 1 0 128 0" />
              </circle>
            </g>

            <g clipPath="url(#loader-flask)">
              <g className="site-loader__liquid">
                <path
                  className="site-loader__wave"
                  d="M-60 0q15 -7 30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0V160H-60Z"
                  fill="url(#loader-liquid)"
                />
              </g>
              <circle className="site-loader__bubble site-loader__bubble--1" cx="48" cy="112" r="3.2" />
              <circle className="site-loader__bubble site-loader__bubble--2" cx="64" cy="112" r="2.2" />
              <circle className="site-loader__bubble site-loader__bubble--3" cx="76" cy="112" r="3.6" />
              <circle className="site-loader__bubble site-loader__bubble--4" cx="57" cy="112" r="1.8" />
            </g>

            <path className="site-loader__glass" d={flask} pathLength="1" />
            <path className="site-loader__rim" d="M44 14H76" pathLength="1" />
          </svg>
        </div>

        <p className="site-loader__word" aria-hidden="true">
          {loaderWord.split("").map((char, index) => (
            <span key={index} style={{ ["--c" as string]: index }}>
              {char === " " ? "\u00A0" : char}
            </span>
          ))}
        </p>
        <p className="site-loader__brand" aria-hidden="true">Learn It. Build It. Understand It.</p>
      </div>
      <span className="sr-only">Loading UzoMuta STEM</span>
    </div>
  );
}

export function SiteLayout({ page, children }: { page: SitePage; children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="site-header__inner">
          <Link className="site-logo" to="/" aria-label="UzoMuta STEM home" onClick={() => setMenuOpen(false)}>
            <span className="site-logo__image">
              <img src={navLogoUrl} alt="UzoMuta STEM" />
            </span>
          </Link>

          <nav className="site-nav__desktop" aria-label="Primary navigation">
            <div className="site-nav__links">
              {navigation.map((item) => (
                <div className={`site-nav__item${item.menu ? " has-menu" : ""}`} key={item.to}>
                  <Link className="site-nav__link" to={item.to} aria-current={page === item.page ? "page" : undefined}>
                    {item.label}
                    {item.menu ? <ChevronDown aria-hidden="true" /> : null}
                  </Link>
                  {item.menu ? (
                    <ul className="site-nav__menu">
                      <li><Link to={item.to}>All locations</Link></li>
                      {locations.map((l) => (
                        <li key={l.slug}>
                          <Link to={item.to as "/after-school"} search={{ location: l.slug }}>{l.name}, {l.region}</Link>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              ))}
            </div>
          </nav>

          <Button className="site-header__cta" asChild size="sm">
            <Link to="/schedule">Register Now <ArrowRight aria-hidden="true" /></Link>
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
          {navigation.map((item) =>
            item.menu ? (
              <details className="mnav-group" key={item.to}>
                <summary>{item.label}</summary>
                <Link to={item.to} onClick={() => setMenuOpen(false)}>All locations</Link>
                {locations.map((l) => (
                  <Link key={l.slug} to={item.to as "/after-school"} search={{ location: l.slug }} onClick={() => setMenuOpen(false)}>
                    {l.name}, {l.region}
                  </Link>
                ))}
              </details>
            ) : (
              <Link key={item.to} to={item.to} aria-current={page === item.page ? "page" : undefined} onClick={() => setMenuOpen(false)}>
                {item.label}
              </Link>
            ),
          )}
          <div className="site-mobile-menu__cta">
            <Button asChild className="w-full">
              <Link to="/schedule" onClick={() => setMenuOpen(false)}>Register Now <ArrowRight aria-hidden="true" /></Link>
            </Button>
          </div>
        </nav>
      </header>

      <div className="site-announce">
        {winterBanner.show ? (
          <p>
            {winterBanner.text}{" "}
            <a href={winterBanner.url} target="_blank" rel="noreferrer">{winterBanner.linkLabel}</a>
          </p>
        ) : (
          <p>Learn It. Build It. Understand It. <Link to="/schedule">See the schedule</Link></p>
        )}
      </div>

      <main className="site-main">{children}</main>

      <footer className="site-footer">
        <div className="site-footer__inner">
          <div className="site-footer__brand">
            <Link className="site-logo" to="/" aria-label="UzoMuta STEM home">
              <span className="site-logo__image">
                <img src={logoUrl} alt="UzoMuta STEM" />
              </span>
            </Link>
            <p>UzoMuta STEM: Learn It. Build It. Understand It. Hands-on STEAM learning that shows children the how and why, for ages 5-12.</p>
          </div>
          <div className="site-footer__column">
            <h2>Explore</h2>
            <ul>
              <li><Link to="/about"><Compass aria-hidden="true" /> About us</Link></li>
              <li><Link to="/programs"><FlaskConical aria-hidden="true" /> What children explore</Link></li>
              <li><Link to="/events"><CalendarDays aria-hidden="true" /> Events</Link></li>
              <li><Link to="/gallery"><Images aria-hidden="true" /> Gallery</Link></li>
            </ul>
          </div>
          <div className="site-footer__column">
            <h2>Get started</h2>
            <ul>
              <li><Link to="/schedule"><ClipboardPen aria-hidden="true" /> Schedule and registration</Link></li>
              <li><Link to="/birthday-parties"><PartyPopper aria-hidden="true" /> Birthday parties</Link></li>
              <li><Link to="/faq"><CircleHelp aria-hidden="true" /> FAQs</Link></li>
              <li><Link to="/contact"><Mail aria-hidden="true" /> Contact</Link></li>
            </ul>
          </div>
          <div className="site-footer__column">
            <h2>Say hello</h2>
            <div className="site-footer__social">
              <a href="mailto:admin@uzomuta.com" aria-label="Email admin@uzomuta.com" title="admin@uzomuta.com">
                <Mail aria-hidden="true" />
              </a>
              <SocialLinks className="site-footer__social-links" iconOnly />
            </div>
          </div>
          <nav className="site-footer__policies" aria-label="Policies">
            <Link to="/rules">Rules and Regulations</Link>
            <Link to="/waiver">Release and Waiver</Link>
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Terms and Conditions</Link>
            <Link to="/refunds">Cancellation and Refund Policy</Link>
          </nav>
          <div className="site-footer__bottom">
            <p>© {new Date().getFullYear()} UzoMuta STEM</p>
            <p>Curiosity, creativity and understanding through doing.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}