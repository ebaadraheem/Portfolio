import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { getPublishedPost } from "../../lib/content";
import { renderContent } from "../../lib/markdown";
import { formatDate } from "../../lib/format";

export const revalidate = 3600;

export async function generateMetadata({ params }) {
  const post = await getPublishedPost(params.slug);
  if (!post) return { title: "Post not found | Ebaad Raheem" };
  return {
    title: `${post.title} | Ebaad Raheem`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      authors: ["Ebaad Raheem"],
    },
  };
}

export default async function BlogPost({ params }) {
  const post = await getPublishedPost(params.slug);
  if (!post) notFound();

  const html = renderContent(post.content, post.title);

  return (
    <div className="bg-paper text-ink min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 px-6 py-12 md:py-16">
        <article className="max-w-3xl mx-auto">
          <Link href="/blog" className="text-sm text-navy hover:text-gold transition-all">
            &larr; All posts
          </Link>

          <header className="mt-6 mb-10 pb-8 border-b border-line">
            <h1 className="text-3xl md:text-5xl font-serif font-bold text-navy leading-tight mb-5">
              {post.title}
            </h1>
            <p className="text-sm text-ink-muted flex flex-wrap gap-x-2 gap-y-1">
              <span>
                Published <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
              </span>
              <span aria-hidden>&middot;</span>
              <span className="text-gold font-medium">
                Last updated <time dateTime={post.updatedAt}>{formatDate(post.updatedAt)}</time>
              </span>
              <span aria-hidden>&middot;</span>
              <span>{post.readingMinutes} min read</span>
            </p>
          </header>

          <div
            className="post-body prose prose-lg max-w-none"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        </article>
      </main>
      <Footer />
    </div>
  );
}
