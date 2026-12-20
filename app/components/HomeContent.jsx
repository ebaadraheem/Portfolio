"use client";
import About from "./About";
import Publications from "./Publications";
import ResearchProject from "./ResearchProject";
import Footer from "./Footer";
import Navbar from "./Navbar";
import LatestPosts from "./LatestPosts";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import News from "./News";
import Experience from "./Experience";
import { SITE } from "../lib/site";

const engineeringProjects = [
  {
    name: "SkillMorph",
    description:
      "An online course marketplace (create, sell, and buy courses) with Stripe-connected payments/payouts and an LLM-based support chatbot orchestrated via LangGraph, backed by a REST API over PostgreSQL.",
    stack: ["React", "Node.js", "PostgreSQL", "LangGraph", "Stripe Connect"],
    live: "https://skillmorph.vercel.app/",
    code: "https://github.com/ebaadraheem/SkillMorph.git",
  },
  {
    name: "SnapMart",
    description:
      "A cloud-native point-of-sale system with a MERN backend, serverless image optimization via Azure Functions, and a containerized deployment on Azure Container Apps.",
    stack: ["MERN", "Azure Functions", "Cosmos DB", "Docker", "Azure Container Apps"],
    live: "https://snapmart-frontend-b2hbajcjczfcbvct.centralindia-01.azurewebsites.net/",
    code: "https://github.com/ebaadraheem/SnapMart.git",
  },
  {
    name: "ShopSphere",
    description:
      "A full-stack e-commerce platform with Stripe payments, Firebase authentication, and a full admin dashboard for product and order management.",
    stack: ["MERN", "Firebase", "Stripe", "AWS S3", "Tailwind CSS"],
    live: "https://shopsphere-olive.vercel.app/",
    code: "https://github.com/ebaadraheem/ShopSphere.git",
  },
  {
    name: "RecipeApp",
    description:
      "A React Native mobile app for browsing, managing, and saving recipes, with Firebase authentication and Zustand-based state management.",
    stack: ["React Native", "Expo", "Firebase", "Zustand"],
    live: "https://drive.google.com/file/d/1_-zATl_JNZKY9KPhvew5SdiCtvu51vVh/view?usp=drivesdk",
    liveLabel: "Download APK",
    code: "https://github.com/ebaadraheem/RecipeApp.git",
  },
];

export default function HomeContent({ news, latestPosts }) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const projectsSection = document.getElementById("projects");
      if (projectsSection) {
        const topOffset = projectsSection.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        if (topOffset < windowHeight * 0.75) {
          setIsVisible(true);
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

   const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>

      <div className="bg-paper text-ink min-h-screen">
        <Navbar />
        <main>
          {/* Hero */}
          <section
            id="hero"
            className="flex flex-col mt-6 sm:mt-10 p-2 items-center justify-center min-h-[70vh] text-center"
          >
            <p className="text-gold font-medium tracking-wide uppercase text-sm md:text-base mb-4">
              Final-Year CS Undergraduate &middot; Researching Reliable LLM Agents
            </p>
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-navy max-w-4xl leading-tight">
              Hi, I&rsquo;m Ebaad Raheem.
            </h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 text-lg md:text-2xl text-ink-muted max-w-3xl px-4"
            >
              I study why LLM agents become unreliable over long
              conversations, long tasks and limited hardware, and how to make
              them reliable without simply adding more context and compute.
            </motion.p>
            <motion.div
              className="mt-8 flex flex-wrap justify-center gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
            >
              <div onClick={() => scrollToSection("publications")} className="px-6 py-3 rounded-md bg-navy text-paper hover:bg-navy-dark transition-all cursor-pointer">View Publications</div>
    
              <a
                href={`mailto:${SITE.email}`}
                className="px-6 py-3 rounded-md border border-navy text-navy hover:bg-navy hover:text-paper transition-all"
              >
                Get in Touch
              </a>
            </motion.div>
            {/* <p className="mt-8 text-sm text-ink-muted">
              Applying to PhD and research master&rsquo;s programs for Fall 2027.
            </p> */}
          </section>

          <News items={news} />
          <About />
          <Publications />
          <ResearchProject />
          <Experience />

          {/* Engineering Projects — secondary, supporting evidence */}
          <section
            id="projects"
            className="px-6 py-24 flex flex-col justify-center items-center bg-paper"
          >
            <div className="max-w-5xl w-full">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-navy mb-3 text-center">
                Selected Engineering Work
              </h2>
              <p className="text-ink-muted text-center max-w-2xl mx-auto mb-12">
                Full-stack and cloud systems I have built and deployed, including
                LLM-agent integrations, payments and containerized backends.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {engineeringProjects.map((proj, idx) => (
                  <motion.div
                    key={proj.name}
                    className="bg-paper border border-line rounded-lg p-6 shadow-sm"
                    initial={{ opacity: 0, y: 30 }}
                    animate={
                      isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }
                    }
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                  >
                    <h3 className="text-lg font-serif font-semibold text-navy mb-2">
                      {proj.name}
                    </h3>
                    <p className="text-sm text-ink-muted leading-relaxed mb-4">
                      {proj.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {proj.stack.map((tech) => (
                        <span
                          key={tech}
                          className="text-xs px-2 py-1 rounded bg-navy/5 text-navy border border-navy/15"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="flex justify-between text-sm">
                      {/* <a
                        target="_blank"
                        rel="noreferrer"
                        href={proj.live}
                        className="text-navy font-medium hover:text-gold transition-all"
                      >
                        {proj.liveLabel || "Live Site"}
                      </a> */}
                      <a
                        target="_blank"
                        rel="noreferrer"
                        href={proj.code}
                        className="text-navy font-medium hover:text-gold transition-all"
                      >
                        GitHub
                      </a>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          <LatestPosts posts={latestPosts} />

          <Footer />
        </main>
      </div>
    </>
  );
}
