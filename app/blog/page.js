import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { listPublishedPosts } from "../lib/content";
import { formatDate } from "../lib/format";

export const revalidate = 3600;

export const metadata = {
  title: "Blog | Ebaad Raheem",
  description: "Writing by Ebaad Raheem on LLM agents, post-training and what I am building.",
  openGraph: {
    title: "Blog | Ebaad Raheem",
    description: "Writing by Ebaad Raheem on LLM agents, post-training and what I am building.",
    type: "website",
  },
};

export default async function BlogIndex() {
  const posts = await listPublishedPosts();

  return (
    <div className="bg-paper text-ink min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 px-6 py-16 md:py-20">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-navy mb-3">Blog</h1>
          <p className="text-lg text-ink-muted mb-12">
            Notes from what I am learning and building.
          </p>

          {posts.length === 0 ? (
            <p className="text-ink-muted border border-line rounded-lg p-8 text-center bg-paper-alt">
              The first post is on its way.
            </p>
          ) : (
            <ul className="divide-y divide-line border-t border-b border-line">
              {posts.map((post) => (
                <li key={post.id}>
                  <Link href={`/blog/${post.slug}`} className="group block py-8">
                    <p className="text-sm text-gold font-medium mb-2">
                      {formatDate(post.publishedAt)}
                    </p>
                    <h2 className="text-2xl font-serif font-bold text-navy group-hover:text-gold transition-all mb-2">
                      {post.title}
                    </h2>
                    <p className="text-ink-muted leading-relaxed mb-3">{post.excerpt}</p>
                    <p className="text-xs text-ink-muted">
                      Last updated {formatDate(post.updatedAt)} &middot; {post.readingMinutes} min read
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
