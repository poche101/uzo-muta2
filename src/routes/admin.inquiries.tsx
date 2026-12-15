import { createFileRoute } from "@tanstack/react-router";

import { listInquiries } from "@/lib/admin.functions";

type Inquiry = {
  id: number;
  contact_name: string;
  contact_email: string;
  phone: string | null;
  organization: string | null;
  interest: string;
  message: string;
  preferred_date: string | null;
  child_age: number | null;
  participant_count: number | null;
  activity_preferences: string | null;
  created_at: string;
};

export const Route = createFileRoute("/admin/inquiries")({
  loader: () => listInquiries() as Promise<Inquiry[]>,
  errorComponent: ({ error }) => <p className="form-error">{error.message}</p>,
  component: InquiriesPage,
});

function InquiriesPage() {
  const rows = Route.useLoaderData();
  return (
    <section>
      <h1>Inquiries</h1>
      <p className="admin-lede">Messages sent from the contact form and party request.</p>
      {rows.length === 0 ? <p className="admin-message">No inquiries yet.</p> : (
        <div className="admin-list">
          {rows.map((row) => (
            <article key={row.id}>
              <header>
                <h2>{row.contact_name}</h2>
                <time>{row.created_at}</time>
              </header>
              <p className="admin-meta">
                {row.interest}
                {" · "}
                <a href={`mailto:${row.contact_email}`}>{row.contact_email}</a>
                {row.phone ? ` · ${row.phone}` : ""}
                {row.organization ? ` · ${row.organization}` : ""}
              </p>
              <p>{row.message}</p>
              {row.preferred_date || row.child_age || row.participant_count || row.activity_preferences ? (
                <p className="admin-meta">
                  {[
                    row.preferred_date ? `Date ${row.preferred_date}` : "",
                    row.child_age ? `Age ${row.child_age}` : "",
                    row.participant_count ? `${row.participant_count} people` : "",
                    row.activity_preferences ?? "",
                  ].filter(Boolean).join(" · ")}
                </p>
              ) : null}
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
