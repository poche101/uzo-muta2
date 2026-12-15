import { Outlet, createFileRoute, redirect, useRouterState } from "@tanstack/react-router";

import { AdminNav } from "@/components/admin/AdminScreen";
import { getSession } from "@/lib/admin.functions";

export const Route = createFileRoute("/admin")({
  beforeLoad: async ({ location }) => {
    if (location.pathname === "/admin/login") return;
    const session = await getSession();
    if (!session.signedIn) throw redirect({ to: "/admin/login" });
  },
  pendingComponent: AdminPending,
  errorComponent: AdminRouteError,
  component: AdminLayout,
});

function AdminPending() {
  return (
    <main className="admin-login">
      <p className="admin-card">Opening admin…</p>
    </main>
  );
}

function AdminRouteError({ error }: { error: Error }) {
  return (
    <main className="admin-login">
      <div className="admin-card">
        <h1>Admin didn’t open</h1>
        <p>{error.message || "Refresh the page and try again."}</p>
      </div>
    </main>
  );
}

function AdminLayout() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  if (pathname === "/admin/login") return <Outlet />;
  return (
    <div className="admin-shell">
      <AdminNav />
      <main className="admin-main">
        <Outlet />
      </main>
    </div>
  );
}
