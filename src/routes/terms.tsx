import { createFileRoute } from "@tanstack/react-router";

import { PolicyPage } from "@/components/site/PolicyPage";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms and Conditions | UzoMuta STEM" },
      { name: "description", content: "Terms and Conditions for UzoMuta STEM programs and website." },
      { property: "og:title", content: "Terms and Conditions | UzoMuta STEM" },
      { property: "og:type", content: "website" },
    ],
  }),
  component: () => <PolicyPage slug="terms" />,
});
