import { createFileRoute } from "@tanstack/react-router";

import { PolicyPage } from "@/components/site/PolicyPage";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy | UzoMuta STEM" },
      { name: "description", content: "Privacy Policy for UzoMuta STEM programs and website." },
      { property: "og:title", content: "Privacy Policy | UzoMuta STEM" },
      { property: "og:type", content: "website" },
    ],
  }),
  component: () => <PolicyPage slug="privacy" />,
});
