import { Link, useRouter } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";

import logoUrl from "@/assets/uzomuta-logo.png";
import { logoutAdmin } from "@/lib/admin.functions";

export function AdminNav() {
  const router = useRouter();
  const logout = useServerFn(logoutAdmin);

  return (
    <header className="admin-bar">
      <Link to="/" className="admin-bar__logo" aria-label="Uzo Muta STEM home">
        <img src={logoUrl} alt="" />
      </Link>
      <nav className="admin-bar__links" aria-label="Admin">
        <Link to="/admin">Overview</Link>
        <Link to="/admin/registrations">Registrations</Link>
        <Link to="/admin/inquiries">Inquiries</Link>
        <Link to="/admin/posts">Posts</Link>
      </nav>
      <button
        className="admin-button admin-button--quiet"
        type="button"
        onClick={async () => {
          await logout();
          await router.navigate({ to: "/admin/login" });
        }}
      >
        Log out
      </button>
    </header>
  );
}

export function AdminMessage({ children }: { children: string }) {
  return <p className="admin-message">{children}</p>;
}
