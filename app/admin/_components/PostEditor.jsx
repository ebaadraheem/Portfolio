"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import AdminHeader from "./AdminHeader";
import { api } from "./api";
import { firstHeading, readingMinutes, renderContent, slugify } from "../../lib/markdown";
import { formatDateTime } from "../../lib/format";

const field =
  "w-full px-3 py-2 rounded-md border border-line bg-white focus:outline-none focus:border-navy";

export default function PostEditor({ postId }) {
  const router = useRouter();
  const isNew = !postId;

  const [loaded, setLoaded] = useState(isNew);
  const [post, setPost] = useState(null); // last saved version
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [slug, setSlug] = useState("");
  const [slugTouched, setSlugTouched] = useState(false);
  const [view, setView] = useState("write");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState(null); // { kind: "ok" | "error", text }

  useEffect(() => {
    if (isNew) return;
    api(`/api/admin/posts/${postId}`)
      .then(({ post }) => {
        setPost(post);
        setTitle(post.title);
        setContent(post.content);
        setSlug(post.slug);
        setSlugTouched(true);
        setLoaded(true);
      })
      .catch((e) => {
        setMessage({ kind: "error", text: e.message });
        setLoaded(true);
      });
  }, [isNew, postId]);

  const effectiveTitle = title.trim() || firstHeading(content);

  // New posts: the URL follows the title until you type your own.
  useEffect(() => {
    if (!slugTouched) setSlug(slugify(effectiveTitle));
  }, [effectiveTitle, slugTouched]);

  const dirty = isNew
    ? Boolean(title || content)
    : Boolean(post) && (title !== post.title || content !== post.content || slug !== post.slug);

  const dirtyRef = useRef(dirty);
  dirtyRef.current = dirty;
  useEffect(() => {
    const warn = (e) => {
      if (dirtyRef.current) {
        e.preventDefault();
        e.returnValue = "";
      }
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, []);

  const save = useCallback(
    async (published) => {
      setBusy(true);
      setMessage(null);
      const body = { title, content, slug, published };
      try {
        if (isNew) {
          const { post: created } = await api("/api/admin/posts", { method: "POST", body });
          dirtyRef.current = false;
          router.replace(`/admin/posts/${created.id}?saved=${published ? "published" : "draft"}`);
          return;
        }
        const { post: saved } = await api(`/api/admin/posts/${postId}`, { method: "PUT", body });
        setPost(saved);
        setTitle(saved.title);
        setContent(saved.content);
        setSlug(saved.slug);
        setMessage({
          kind: "ok",
          text: saved.published ? "Saved. The post is live." : "Saved as a draft (not visible on the site).",
        });
      } catch (e) {
        setMessage({ kind: "error", text: e.message });
      } finally {
        setBusy(false);
      }
    },
    [content, isNew, postId, router, slug, title]
  );

  // Message after creating a post.
  useEffect(() => {
    const saved = new URLSearchParams(window.location.search).get("saved");
    if (saved) {
      setMessage({
        kind: "ok",
        text: saved === "published" ? "Published. The post is live." : "Saved as a draft.",
      });
      window.history.replaceState(null, "", window.location.pathname);
    }
  }, []);

  // Ctrl/Cmd + S saves without changing whether the post is published.
  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
        e.preventDefault();
        if (!busy) save(isNew ? false : Boolean(post?.published));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [busy, isNew, post, save]);

  const remove = async () => {
    if (!window.confirm(`Delete "${post.title}"? This cannot be undone.`)) return;
    setBusy(true);
    try {
      await api(`/api/admin/posts/${postId}`, { method: "DELETE" });
      dirtyRef.current = false;
      router.push("/admin");
    } catch (e) {
      setMessage({ kind: "error", text: e.message });
      setBusy(false);
    }
  };

  const previewHtml = useMemo(
    () => (view === "preview" ? renderContent(content, effectiveTitle) : ""),
    [view, content, effectiveTitle]
  );

  if (!loaded) {
    return (
      <>
        <AdminHeader />
        <p className="max-w-5xl mx-auto px-6 py-10 text-sm text-ink-muted">Loading…</p>
      </>
    );
  }

  const published = Boolean(post?.published);

  return (
    <>
      <AdminHeader />
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        <Link href="/admin" className="text-sm text-navy hover:text-gold">
          &larr; All posts
        </Link>
        <div className="flex flex-wrap items-center justify-between gap-3 mt-3 mb-6">
          <h1 className="text-2xl font-serif font-bold text-navy">
            {isNew ? "New post" : "Edit post"}
          </h1>
          {!isNew && post && (
            <span
              className={`text-xs uppercase tracking-wide font-semibold px-2 py-1 rounded ${
                published ? "bg-green-100 text-green-800" : "bg-gold-light/40 text-ink"
              }`}
            >
              {published ? "Published" : "Draft"}
            </span>
          )}
        </div>

        {message && (
          <p
            className={`text-sm rounded-md p-3 mb-5 border ${
              message.kind === "ok"
                ? "bg-green-50 border-green-200 text-green-800"
                : "bg-red-50 border-red-200 text-red-700"
            }`}
          >
            {message.text}
            {message.kind === "ok" && published && post && (
              <>
                {" "}
                <a href={`/blog/${post.slug}`} target="_blank" rel="noreferrer" className="underline font-medium">
                  View post
                </a>
              </>
            )}
          </p>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_260px] gap-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1" htmlFor="title">
                Title <span className="text-ink-muted font-normal">(optional if your content starts with a heading)</span>
              </label>
              <input
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={firstHeading(content) || "Post title"}
                className={`${field} text-lg font-serif`}
              />
            </div>

            <div>
              <div className="flex items-end justify-between mb-1">
                <label className="block text-sm font-medium" htmlFor="content">
                  Content
                </label>
                <div className="flex text-sm border border-line rounded-md overflow-hidden">
                  {["write", "preview"].map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setView(v)}
                      className={`px-3 py-1 capitalize ${view === v ? "bg-navy text-paper" : "bg-paper text-ink-muted hover:text-navy"}`}
                    >
                      {v}
                    </button>
                  ))}
                </div>
              </div>

              {view === "write" ? (
                <textarea
                  id="content"
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder={"Paste your post here: Markdown or HTML.\n\n# My first post\n\nSome **bold** text, a [link](https://example.com), and code:\n\n```python\nprint(\"hello\")\n```"}
                  spellCheck
                  className={`${field} font-mono text-sm leading-relaxed min-h-[60vh] resize-y`}
                />
              ) : (
                <div className="bg-paper border border-line rounded-md p-6 md:p-10 min-h-[60vh]">
                  <h1 className="text-3xl md:text-4xl font-serif font-bold text-navy mb-6">
                    {effectiveTitle || <span className="text-ink-muted">Untitled</span>}
                  </h1>
                  <div className="post-body prose prose-lg max-w-none" dangerouslySetInnerHTML={{ __html: previewHtml }} />
                </div>
              )}
              <p className="text-xs text-ink-muted mt-2">
                {content ? `${readingMinutes(content)} min read · ` : ""}Ctrl/Cmd + S saves.
              </p>
            </div>
          </div>

          <aside className="space-y-4">
            <div className="bg-paper border border-line rounded-lg p-4 space-y-3">
              {isNew || !published ? (
                <>
                  <button
                    onClick={() => save(true)}
                    disabled={busy}
                    className="w-full px-4 py-2.5 rounded-md bg-navy text-paper hover:bg-navy-dark font-medium disabled:opacity-60"
                  >
                    {busy ? "Saving…" : "Publish"}
                  </button>
                  <button
                    onClick={() => save(false)}
                    disabled={busy}
                    className="w-full px-4 py-2 rounded-md border border-navy text-navy hover:bg-navy hover:text-paper disabled:opacity-60"
                  >
                    Save draft
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => save(true)}
                    disabled={busy || !dirty}
                    className="w-full px-4 py-2.5 rounded-md bg-navy text-paper hover:bg-navy-dark font-medium disabled:opacity-50"
                  >
                    {busy ? "Saving…" : "Save changes"}
                  </button>
                  <button
                    onClick={() => save(false)}
                    disabled={busy}
                    className="w-full px-4 py-2 rounded-md border border-line text-ink-muted hover:text-navy hover:border-navy disabled:opacity-60"
                  >
                    Unpublish (back to draft)
                  </button>
                </>
              )}
              {dirty && !isNew && <p className="text-xs text-gold">You have unsaved changes.</p>}
            </div>

            {post && (
              <div className="bg-paper border border-line rounded-lg p-4 text-sm space-y-1">
                <p>
                  <span className="text-ink-muted">Last edited:</span> {formatDateTime(post.updatedAt)}
                </p>
                <p>
                  <span className="text-ink-muted">Published:</span>{" "}
                  {post.publishedAt ? formatDateTime(post.publishedAt) : "not yet"}
                </p>
                <p>
                  <span className="text-ink-muted">Created:</span> {formatDateTime(post.createdAt)}
                </p>
              </div>
            )}

            <div className="bg-paper border border-line rounded-lg p-4">
              <label className="block text-sm font-medium mb-1" htmlFor="slug">
                Web address
              </label>
              <div className="flex items-center text-sm">
                <span className="text-ink-muted mr-1">/blog/</span>
                <input
                  id="slug"
                  value={slug}
                  onChange={(e) => {
                    setSlugTouched(true);
                    setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9-]+/g, "-"));
                  }}
                  className={`${field} py-1 text-sm`}
                />
              </div>
              {!isNew && post && slug !== post.slug && published && (
                <p className="text-xs text-gold mt-2">Changing this breaks links people already shared.</p>
              )}
            </div>

            <div className="bg-paper border border-line rounded-lg p-4 text-xs text-ink-muted space-y-2 leading-relaxed">
              <p className="font-medium text-ink text-sm">What to paste</p>
              <p>
                <strong>Markdown</strong> is easiest: <code># Heading</code>, <code>**bold**</code>,{" "}
                <code>[link](url)</code>, <code>![alt](image-url)</code>, lists, tables and{" "}
                <code>```code blocks```</code>.
              </p>
              <p>
                <strong>HTML</strong> also works, as a fragment or a whole page; only the body is used. You can mix
                both.
              </p>
              <p>Images: paste a link to an image hosted elsewhere (GitHub, Hugging Face, Imgur).</p>
            </div>

            {!isNew && post && (
              <button onClick={remove} disabled={busy} className="text-sm text-red-700 hover:underline">
                Delete this post
              </button>
            )}
          </aside>
        </div>
      </main>
    </>
  );
}
