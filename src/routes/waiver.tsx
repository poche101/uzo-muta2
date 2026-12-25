import { createFileRoute } from "@tanstack/react-router";

import { PolicyPage } from "@/components/site/PolicyPage";

export const Route = createFileRoute("/waiver")({
  head: () => ({
    meta: [
      { title: "Release and Waiver of Liability | UzoMuta STEM" },
      { name: "description", content: "Release and Waiver of Liability for UzoMuta STEM programs and website." },
      { property: "og:title", content: "Release and Waiver of Liability | UzoMuta STEM" },
      { property: "og:type", content: "website" },
    ],
  }),
  component: () => <PolicyPage slug="waiver" />,
});
