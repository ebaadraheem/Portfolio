"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import useReveal from "./useReveal";
import { formatDate } from "../lib/format";

// "Blog" section on the home page: the three newest posts.
// Hidden until the first post is published.
const LatestPosts = ({ posts = [] }) => {
  const isVisible = useReveal("blog");
  if (!posts.length) return null;

  return (
    <section id="blog" className="px-6 py-24 flex flex-col items-center bg-paper-alt">
      <div className="max-w-5xl w-full">
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-navy mb-3 text-center">
          Blog
        </h2>
        <p className="text-ink-muted text-center max-w-2xl mx-auto mb-12">
          Notes from what I am learning and building.
        </p>

        <div className="flex flex-wrap justify-center gap-6">
          {posts.map((post, idx) => (
            <motion.div
              key={post.id}
              className="w-full md:w-[calc((100%-3rem)/3)]"
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <Link
                href={`/blog/${post.slug}`}
                className="group h-full flex flex-col bg-paper border border-line rounded-lg p-6 shadow-sm hover:border-gold transition-all"
              >
                <span className="text-xs font-medium text-gold uppercase tracking-wide mb-2">
                  {formatDate(post.publishedAt)}
                </span>
                <h3 className="text-lg font-serif font-semibold text-navy mb-2 group-hover:text-gold transition-all">
                  {post.title}
                </h3>
                <p className="text-sm text-ink-muted leading-relaxed mb-4 flex-1">{post.excerpt}</p>
                <span className="text-xs text-ink-muted">
                  Updated {formatDate(post.updatedAt)} &middot; {post.readingMinutes} min read
                </span>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            href="/blog"
            className="inline-block px-6 py-3 rounded-md border border-navy text-navy hover:bg-navy hover:text-paper transition-all"
          >
            All posts
          </Link>
        </div>
      </div>
    </section>
  );
};

export default LatestPosts;
