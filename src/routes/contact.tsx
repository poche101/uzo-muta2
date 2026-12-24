import { Mail } from "lucide-react";
import { createFileRoute } from "@tanstack/react-router";

import { InquiryForm } from "@/components/site/LeadForms";
import { PageIntro, SiteLayout, SocialLinks } from "@/components/site/SiteLayout";
import discoveryImage from "@/assets/session-bowl.jpg";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact UzoMuta STEM" },
      { name: "description", content: "Send UzoMuta STEM a question about programs, school partnerships, community activities or a celebration." },
      { property: "og:title", content: "Contact UzoMuta STEM" },
      { property: "og:description", content: "Get in touch with UzoMuta STEM about hands-on learning experiences." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <SiteLayout page="contact">
      <div className="site-content">
        <PageIntro eyebrow="Contact us" title="What are you curious about?" description="Ask about a program, share a partnership idea or tell us what your group would like to explore." image={{ src: discoveryImage, alt: "An instructor pouring water while two children watch" }} />
        <section className="section-block section-block--compact">
          <div className="contact-layout">
            <div className="story-copy">
              <p className="section-eyebrow">We’d love to hear from you</p>
              <h2>Let’s start a conversation.</h2>
              <p>Send a note with a little context and the UzoMuta STEM team can follow up with you.</p>
              <div className="contact-list">
                <a className="contact-email" href="mailto:admin@uzomuta.com"><Mail aria-hidden="true" /> <span>admin@uzomuta.com</span></a>
                <SocialLinks className="contact-socials" />
              </div>
            </div>
            <InquiryForm />
          </div>
        </section>
      </div>
    </SiteLayout>
  );
}