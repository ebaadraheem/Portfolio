"use client";
import { useState } from "react";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Could not sign in.");
      const next = new URLSearchParams(window.location.search).get("next") || "/admin";
      // Only follow links inside the admin area.
      window.location.href = next.startsWith("/admin") ? next : "/admin";
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center px-4">
      <form
        onSubmit={submit}
        className="w-full max-w-sm bg-paper border border-line rounded-lg shadow-sm p-8"
      >
        <h1 className="text-2xl font-serif font-bold text-navy mb-1">Admin sign-in</h1>
        <p className="text-sm text-ink-muted mb-6">Blog posts and News for ebaadraheem.online</p>

        <label className="block text-sm font-medium text-ink mb-1" htmlFor="email">
          Email
        </label>
        <input
          id="email"
          type="email"
          autoComplete="username"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full mb-4 px-3 py-2 rounded-md border border-line bg-white focus:outline-none focus:border-navy"
        />

        <label className="block text-sm font-medium text-ink mb-1" htmlFor="password">
          Password
        </label>
        <input
          id="password"
          type="password"
          autoComplete="current-password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full mb-5 px-3 py-2 rounded-md border border-line bg-white focus:outline-none focus:border-navy"
        />

        {error && <p className="text-sm text-red-700 mb-4">{error}</p>}

        <button
          type="submit"
          disabled={busy}
          className="w-full px-4 py-2.5 rounded-md bg-navy text-paper hover:bg-navy-dark transition-all disabled:opacity-60"
        >
          {busy ? "Signing in…" : "Sign in"}
        </button>
      </form>
    </main>
  );
}
