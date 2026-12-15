import { createFileRoute, Link } from "@tanstack/react-router";

import { getAdminOverview } from "@/lib/admin.functions";

export const Route = createFileRoute("/admin/")({
  loader: () => getAdminOverview(),
  errorComponent: AdminOverviewError,
  component: AdminOverview,
});

function AdminOverview() {
  const counts = Route.useLoaderData();
  const cards = [
    { label: "Registrations", value: counts.registrations, to: "/admin/registrations" as const },
    { label: "Inquiries", value: counts.inquiries, to: "/admin/inquiries" as const },
    { label: "Posts", value: counts.posts, to: "/admin/posts" as const },
  ];

  return (
    <section>
      <h1>Overview</h1>
      <p className="admin-lede">New registrations and inquiries are saved here. Posts you publish show on the gallery.</p>
      <div className="admin-stats">
        {cards.map((card) => (
          <Link key={card.label} to={card.to} className="admin-stat">
            <strong>{card.value}</strong>
            <span>{card.label}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

function AdminOverviewError({ error }: { error: Error }) {
  return <p className="form-error">{error.message}</p>;
}
