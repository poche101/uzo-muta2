import { createFileRoute } from "@tanstack/react-router";

import { CategoryPage } from "@/components/site/CategoryPage";

export const Route = createFileRoute("/summer-camps")({
  validateSearch: (search: Record<string, unknown>): { location: string | undefined } => ({
    location: typeof search["location"] === "string" ? search["location"] : undefined,
  }),
  head: () => ({
    meta: [
      { title: "STEM Summer Camps | UzoMuta STEM" },
      { name: "description", content: "STEM summer camps for children in Grades K-5. Choose a town, see current programs and register." },
      { property: "og:title", content: "STEM Summer Camps | UzoMuta STEM" },
      { property: "og:description", content: "STEM summer camps for children in Grades K-5. Choose a town, see current programs and register." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  const { location } = Route.useSearch();
  return <CategoryPage slug="summer-camps" page="summer-camps" initialLocation={location} />;
}
