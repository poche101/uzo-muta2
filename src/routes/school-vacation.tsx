import { createFileRoute } from "@tanstack/react-router";

import { CategoryPage } from "@/components/site/CategoryPage";

export const Route = createFileRoute("/school-vacation")({
  validateSearch: (search: Record<string, unknown>): { location: string | undefined } => ({
    location: typeof search["location"] === "string" ? search["location"] : undefined,
  }),
  head: () => ({
    meta: [
      { title: "School Vacation STEM Programs | UzoMuta STEM" },
      { name: "description", content: "STEM programs during school vacation weeks for children in Grades K-5. Choose a town and register." },
      { property: "og:title", content: "School Vacation STEM Programs | UzoMuta STEM" },
      { property: "og:description", content: "STEM programs during school vacation weeks for children in Grades K-5. Choose a town and register." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  const { location } = Route.useSearch();
  return <CategoryPage slug="school-vacation" page="school-vacation" initialLocation={location} />;
}
