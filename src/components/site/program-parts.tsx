import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

import "./program-parts.css";
import type { Program } from "@/lib/site-data";

/** Virgo has no "&" glyph, so draw it in the body font with proper spacing. */
export function AmpText({ text }: { text: string }) {
  const parts = text.split("&");
  return (
    <>
      {parts.flatMap((part, i) =>
        i === 0
          ? [part.trimEnd()]
          : [
              <span className="amp" key={i}>
                &amp;
              </span>,
              part.trimStart(),
            ],
      )}
    </>
  );
}

function RegLink({ program, className, children }: { program: Program; className?: string; children: ReactNode }) {
  const url = program.details.registrationUrl;
  if (/^https?:/.test(url)) {
    return (
      <a className={className} href={url} target="_blank" rel="noreferrer">
        {children}
      </a>
    );
  }
  return (
    <Link className={className} to="/register">
      {children}
    </Link>
  );
}

export function registerLabel(program: Program) {
  if (!program.details.open) return "Join Our Interest List";
  if (program.slug === "summer-camps") return "Save My Spot";
  if (program.slug === "after-school") return "Join the Club";
  return "Register";
}

export function RegisterButton({ program, className = "hub-btn" }: { program: Program; className?: string }) {
  return (
    <RegLink program={program} className={className}>
      {registerLabel(program)}
    </RegLink>
  );
}

export function ProgramDetailList({ program }: { program: Program }) {
  const d = program.details;
  const rows: [string, string][] = [
    ["Grades", d.grades],
    ["Location", d.location || "To be announced"],
    ["Dates & duration", d.dates || "To be announced"],
    ["Class times", d.times || "To be announced"],
    ["Fees", d.fees || "To be announced"],
  ];
  return (
    <dl className="program-facts">
      {rows.map(([label, value]) => (
        <div key={label}>
          <dt>
            <AmpText text={label} />
          </dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
