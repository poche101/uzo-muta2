import { createFileRoute } from "@tanstack/react-router";

import { PolicyPage } from "@/components/site/PolicyPage";

export const Route = createFileRoute("/rules")({
  head: () => ({
    meta: [
      { title: "Rules and Regulations | UzoMuta STEM" },
      { name: "description", content: "Rules and Regulations for UzoMuta STEM programs and website." },
      { property: "og:title", content: "Rules and Regulations | UzoMuta STEM" },
      { property: "og:type", content: "website" },
    ],
  }),
  component: () => <PolicyPage slug="rules" />,
});
