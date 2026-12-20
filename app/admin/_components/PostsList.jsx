"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { api } from "./api";
import { formatDateTime } from "../../lib/format";

export default function PostsList() {
  const [posts, setPosts] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api("/api/admin/posts")
      .then((d) => setPosts(d.posts))
      .catch((e) => setError(e.message));
  }, []);

  return (
    <section>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-serif font-bold text-navy">Blog posts</h1>
          <p className="text-sm text-ink-muted">Newest edits first.</p>
        </div>
        <Link
          href="/admin/posts/new"
          className="px-4 py-2 rounded-md bg-navy text-paper hover:bg-navy-dark transition-all text-sm font-medium"
        >
          + Add new
        </Link>
      </div>

      {error && <p className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-md p-3">{error}</p>}
      {!posts && !error && <p className="text-sm text-ink-muted">Loading…</p>}
      {posts && posts.length === 0 && (
        <div className="bg-paper border border-line rounded-lg p-10 text-center">
          <p className="text-ink-muted mb-4">No posts yet.</p>
          <Link href="/admin/posts/new" className="text-navy font-medium hover:text-gold">
            Write your first post &rarr;
          </Link>
        </div>
      )}

      {posts && posts.length > 0 && (
        <ul className="bg-paper border border-line rounded-lg divide-y divide-line">
          {posts.map((p) => (
            <li key={p.id} className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-3">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span
                    className={`text-[11px] uppercase tracking-wide font-semibold px-2 py-0.5 rounded ${
                      p.published ? "bg-green-100 text-green-800" : "bg-gold-light/40 text-ink"
                    }`}
                  >
                    {p.published ? "Published" : "Draft"}
                  </span>
                  <Link
                    href={`/admin/posts/${p.id}`}
                    className="font-serif font-semibold text-navy hover:text-gold truncate"
                  >
                    {p.title}
                  </Link>
                </div>
                <p className="text-xs text-ink-muted">
                  Last edited {formatDateTime(p.updatedAt)}
                  {p.publishedAt && <> &middot; Published {formatDateTime(p.publishedAt)}</>}
                  {" "}&middot; /blog/{p.slug}
                </p>
              </div>
              <div className="flex gap-3 text-sm shrink-0">
                {p.published && (
                  <a href={`/blog/${p.slug}`} target="_blank" rel="noreferrer" className="text-ink-muted hover:text-navy">
                    View
                  </a>
                )}
                <Link href={`/admin/posts/${p.id}`} className="text-navy font-medium hover:text-gold">
                  Edit
                </Link>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
