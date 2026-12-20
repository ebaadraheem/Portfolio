"use client";
import Link from "next/link";
import { api } from "./api";

export default function AdminHeader() {
  const signOut = async () => {
    try {
      await api("/api/admin/logout", { method: "POST" });
    } finally {
      window.location.href = "/admin/login";
    }
  };

  return (
    <header className="bg-paper border-b border-line sticky top-0 z-40">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4">
        <Link href="/admin" className="text-xl font-serif font-bold text-navy">
          Ebaad Raheem <span className="text-gold font-sans text-sm font-medium ml-1">Admin</span>
        </Link>
        <div className="flex items-center gap-4 text-sm">
          <a href="/" target="_blank" rel="noreferrer" className="text-navy hover:text-gold transition-all">
            View site
          </a>
          <button onClick={signOut} className="text-ink-muted hover:text-navy transition-all">
            Sign out
          </button>
        </div>
      </div>
    </header>
  );
}
