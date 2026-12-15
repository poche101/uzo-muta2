import { createFileRoute, redirect, useRouter } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useState, type FormEvent } from "react";

import logoUrl from "@/assets/uzomuta-logo.png";
import { getSession, loginAdmin } from "@/lib/admin.functions";

export const Route = createFileRoute("/admin/login")({
  head: () => ({ meta: [{ title: "Admin sign in | Uzo Muta STEM" }] }),
  beforeLoad: async () => {
    const session = await getSession();
    if (session.signedIn) throw redirect({ to: "/admin" });
  },
  component: AdminLoginPage,
});

function AdminLoginPage() {
  const router = useRouter();
  const login = useServerFn(loginAdmin);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError("");
    const form = new FormData(event.currentTarget);
    const result = await login({
      data: {
        email: String(form.get("email") ?? ""),
        password: String(form.get("password") ?? ""),
      },
    });
    setPending(false);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    await router.navigate({ to: "/admin" });
  }

  return (
    <main className="admin-login">
      <form className="admin-card" onSubmit={onSubmit}>
        <img src={logoUrl} alt="Uzo Muta STEM" />
        <h1>Admin</h1>
        <p>Sign in to read registrations and inquiries, and to publish a post.</p>
        <label>
          Email
          <input className="form-control" name="email" type="email" autoComplete="username" required />
        </label>
        <label>
          Password
          <input className="form-control" name="password" type="password" autoComplete="current-password" required />
        </label>
        {error ? <p className="form-error">{error}</p> : null}
        <button className="admin-button" type="submit" disabled={pending}>
          {pending ? "Signing in…" : "Sign in"}
        </button>
      </form>
    </main>
  );
}
