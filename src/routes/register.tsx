import { createFileRoute } from "@tanstack/react-router";

import { getCategory, getLocation } from "@/lib/programs-data";

import { RegistrationForm } from "@/components/site/LeadForms";
import { PageIntro, SiteLayout } from "@/components/site/SiteLayout";
import roboticsImage from "@/assets/fall-2025-1.jpg";

export const Route = createFileRoute("/register")({
  validateSearch: (search: Record<string, unknown>): { category: string | undefined; location: string | undefined; program: string | undefined } => ({
    category: typeof search["category"] === "string" ? search["category"] : undefined,
    location: typeof search["location"] === "string" ? search["location"] : undefined,
    program: typeof search["program"] === "string" ? search["program"] : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Program Registration Request | UzoMuta STEM" },
      { name: "description", content: "Send a registration request for a UzoMuta STEM program. A parent or guardian submits the request; it is not a confirmed place." },
      { property: "og:title", content: "Program Registration Request | UzoMuta STEM" },
      { property: "og:description", content: "Share your program interest with UzoMuta STEM through the parent or guardian registration form." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: RegisterPage,
});

function RegisterPage() {
  const search = Route.useSearch();
  const loc = search["location"] ? getLocation(search["location"]) : undefined;
  const defaults = {
    program: search["category"] ? getCategory(search["category"])?.label : undefined,
    location: loc ? `${loc.name}, ${loc.region}` : undefined,
    session: search["program"],
  };
  return (
    <SiteLayout page="register">
      <div className="site-content">
        <PageIntro eyebrow="Program registration" title="Register or join the interest list." description="Tell us about the learner and the program of interest. A parent or guardian should complete this request." image={{ src: roboticsImage, alt: "Supplies set out on a table before the session" }} />
        <section className="section-block section-block--compact">
          <div className="form-layout">
            <div className="story-copy">
              <p className="section-eyebrow">A few helpful details</p>
              <h2>Start with a request.</h2>
              <p>Share your program preference and the UzoMuta STEM team will follow up with current details.</p>
              <p>Submitting this form does not confirm a place or collect payment. Programs registered through a town recreation department use that department’s own registration site.</p>
            </div>
            <RegistrationForm key={JSON.stringify(defaults)} defaults={defaults} />
          </div>
        </section>
      </div>
    </SiteLayout>
  );
}