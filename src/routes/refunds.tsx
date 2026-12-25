import { createFileRoute } from "@tanstack/react-router";

import { PolicyPage } from "@/components/site/PolicyPage";

export const Route = createFileRoute("/refunds")({
  head: () => ({
    meta: [
      { title: "Cancellation and Refund Policy | UzoMuta STEM" },
      { name: "description", content: "Cancellation and Refund Policy for UzoMuta STEM programs and website." },
      { property: "og:title", content: "Cancellation and Refund Policy | UzoMuta STEM" },
      { property: "og:type", content: "website" },
    ],
  }),
  component: () => <PolicyPage slug="refunds" />,
});
