"use client";
import React from "react";
import { SITE } from "../lib/site";

const Navbar = () => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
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
    <div onClick={() => scrollToSection("about")} className="hover:text-gold transition-all cursor-pointer">About</div>
    <div onClick={() => scrollToSection("publications")} className="hover:text-gold transition-all cursor-pointer">Publications</div>
    <div onClick={() => scrollToSection("research")} className="hover:text-gold transition-all cursor-pointer">Research</div>
    <div onClick={() => scrollToSection("experience")} className="hover:text-gold transition-all cursor-pointer">Experience</div>
    <div onClick={() => scrollToSection("projects")} className="hover:text-gold transition-all cursor-pointer">Projects</div>
    <div onClick={() => scrollToSection("contact")} className="hover:text-gold transition-all cursor-pointer">Contact</div>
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
