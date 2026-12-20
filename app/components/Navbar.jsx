"use client";
import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { SITE } from "../lib/site";

const sections = [
  ["about", "About"],
  ["publications", "Publications"],
  ["research", "Research"],
  ["experience", "Experience"],
  ["projects", "Projects"],
];

const Navbar = () => {
  const router = useRouter();

  // Scrolls on the home page. From other pages (like the blog) it moves to the
  // home page without reloading the browser, and Next.js then scrolls to the section.
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    } else {
      router.push(id === "hero" ? "/" : `/#${id}`);
    }
  };

  return (
    <header className="flex flex-col md:flex-row justify-between items-center gap-3 py-4 px-4 sm:py-6 sm:px-6 bg-paper border-b border-line sticky top-0 z-50">
      <div
        onClick={() => scrollToSection("hero")}
        className="text-xl sm:text-2xl text-navy font-serif font-bold cursor-pointer tracking-tight"
      >
        Ebaad Raheem
      </div>

      <nav className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-sm sm:text-lg text-ink">
        {sections.map(([id, label]) => (
          <div key={id} onClick={() => scrollToSection(id)} className="hover:text-gold transition-all cursor-pointer">
            {label}
          </div>
        ))}
        <Link href="/blog" className="hover:text-gold transition-all">
          Blog
        </Link>
        <div onClick={() => scrollToSection("contact")} className="hover:text-gold transition-all cursor-pointer">
          Contact
        </div>
        <a
          href={SITE.cv}
          target="_blank"
          rel="noreferrer"
          className="px-3 py-1 sm:px-4 sm:py-1.5 border border-navy text-navy rounded-md hover:bg-navy hover:text-paper transition-all text-sm"
        >
          CV
        </a>
      </nav>
    </header>
  );
};

export default Navbar;
