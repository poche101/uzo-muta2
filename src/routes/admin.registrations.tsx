import { createFileRoute } from "@tanstack/react-router";

import { listRegistrations } from "@/lib/admin.functions";

type Registration = {
  id: number;
  guardian_name: string;
  guardian_email: string;
  guardian_phone: string | null;
  participant_name: string;
  participant_age: number;
  program: string;
  location: string | null;
  preferred_session: string | null;
  notes: string | null;
  created_at: string;
};

export const Route = createFileRoute("/admin/registrations")({
  loader: () => listRegistrations() as Promise<Registration[]>,
  errorComponent: ({ error }) => <p className="form-error">{error.message}</p>,
  component: RegistrationsPage,
});

function RegistrationsPage() {
  const rows = Route.useLoaderData();
  return (
    <section>
      <h1>Registrations</h1>
      <p className="admin-lede">Requests sent from the registration form. A request is not a confirmed place.</p>
      {rows.length === 0 ? <p className="admin-message">No registrations yet.</p> : (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>When</th>
                <th>Guardian</th>
                <th>Learner</th>
                <th>Program</th>
                <th>Notes</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.id}>
                  <td>{row.created_at}</td>
                  <td>
                    <strong>{row.guardian_name}</strong>
                    <span>{row.guardian_email}</span>
                    {row.guardian_phone ? <span>{row.guardian_phone}</span> : null}
                  </td>
                  <td>{row.participant_name}, age {row.participant_age}</td>
                  <td>
                    {row.program}
                    {row.location ? <span>{row.location}</span> : null}
                    {row.preferred_session ? <span>{row.preferred_session}</span> : null}
                  </td>
                  <td>{row.notes || "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
