import { createFileRoute } from "@tanstack/react-router";

import { CategoryPage } from "@/components/site/CategoryPage";

export const Route = createFileRoute("/after-school")({
  validateSearch: (search: Record<string, unknown>): { location: string | undefined } => ({
    location: typeof search["location"] === "string" ? search["location"] : undefined,
  }),
  head: () => ({
    meta: [
      { title: "After-School STEM Programs | UzoMuta STEM" },
      { name: "description", content: "After-school STEM for children in Grades K-5. Choose a town, see current programs and register." },
      { property: "og:title", content: "After-School STEM Programs | UzoMuta STEM" },
      { property: "og:description", content: "After-school STEM for children in Grades K-5. Choose a town, see current programs and register." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  const { location } = Route.useSearch();
  return <CategoryPage slug="after-school" page="after-school" initialLocation={location} />;
}
