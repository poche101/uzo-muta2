import { createFileRoute } from "@tanstack/react-router";

import { CategoryPage } from "@/components/site/CategoryPage";

export const Route = createFileRoute("/weekend")({
  validateSearch: (search: Record<string, unknown>): { location: string | undefined } => ({
    location: typeof search["location"] === "string" ? search["location"] : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Weekend STEM Programs | UzoMuta STEM" },
      { name: "description", content: "Weekend STEM workshops for children in Grades K-5. Choose a town, see current programs and register." },
      { property: "og:title", content: "Weekend STEM Programs | UzoMuta STEM" },
      { property: "og:description", content: "Weekend STEM workshops for children in Grades K-5. Choose a town, see current programs and register." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  const { location } = Route.useSearch();
  return <CategoryPage slug="weekend" page="weekend" initialLocation={location} />;
}
