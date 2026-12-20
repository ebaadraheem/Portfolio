"use client";
import { useEffect, useState } from "react";
import AdminHeader from "./_components/AdminHeader";
import PostsList from "./_components/PostsList";
import NewsManager from "./_components/NewsManager";

const TABS = [
  ["posts", "Blog posts"],
  ["news", "News"],
];

export default function AdminDashboard() {
  const [tab, setTab] = useState("posts");

  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get("tab");
    if (t === "news") setTab("news");
  }, []);

  const choose = (t) => {
    setTab(t);
    window.history.replaceState(null, "", t === "posts" ? "/admin" : `/admin?tab=${t}`);
  };

  return (
    <>
      <AdminHeader />
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex gap-1 border-b border-line mb-8">
          {TABS.map(([id, label]) => (
            <button
              key={id}
              onClick={() => choose(id)}
              className={`px-4 py-2 -mb-px border-b-2 text-sm font-medium transition-all ${
                tab === id
                  ? "border-navy text-navy"
                  : "border-transparent text-ink-muted hover:text-navy"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        {tab === "posts" ? <PostsList /> : <NewsManager />}
      </main>
    </>
  );
}
