import { ArrowRight } from "lucide-react";
import { Link } from "@tanstack/react-router";

import "./program-parts.css";
import { getCategory, registrationTarget, statusLabel, type CategorySlug, type Offering } from "@/lib/programs-data";

/** Large, high-contrast registration button. Label and behavior follow the offering's status. */
export function RegisterCta({ offering, big = true }: { offering: Offering; big?: boolean }) {
  const label = statusLabel[offering.status];
  const cls = `register-cta${big ? " register-cta--big" : ""} register-cta--${offering.status}`;
  if (offering.status === "coming-soon") {
    return (
      <button type="button" className={cls} disabled>
        {label}
      </button>
    );
  }
  const target = registrationTarget(offering);
  if (target.external) {
    return (
      <a className={cls} href={target.href} target="_blank" rel="noreferrer">
        {label}
        <ArrowRight aria-hidden="true" />
        <span className="sr-only"> (opens the registration site in a new tab)</span>
      </a>
    );
  }
  return (
    <Link className={cls} to="/register" search={target.search}>
      {label}
      <ArrowRight aria-hidden="true" />
    </Link>
  );
}

/** Shown where no program is listed yet. Sends parents to UzoMuta's own form, pre-filled. */
export function InterestCta({ category, location, big = true }: { category?: CategorySlug; location?: string; big?: boolean }) {
  return (
    <Link
      className={`register-cta${big ? " register-cta--big" : ""} register-cta--interest`}
      to="/register"
      search={{ category, location, program: "Interest list" }}
    >
      Join the Interest List
      <ArrowRight aria-hidden="true" />
    </Link>
  );
}

export function categoryName(slug: string) {
  return getCategory(slug)?.label ?? slug;
}
