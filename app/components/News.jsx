"use client";
import { motion } from "framer-motion";
import useReveal from "./useReveal";

const news = [
  { date: "Dec 2026", text: "Currently studying LLM post-training from first principles." },
  { date: "Fall 2026", text: "Two papers under review at the EACL 2027 Student Research Workshop." },
  { date: "Sep 2026", text: "Began research on step-failure prediction for local multi-agent LLM systems with Dr. Asad Abbas." },
  { date: "Jan 2026", text: "Joined TugOnn Schweiz (Switzerland) as a remote Software Engineer." },
  { date: "Oct 2025", text: "Earned the Microsoft Certified: Azure Developer Associate (AZ-204) certification." },
];

const News = () => {
  const isVisible = useReveal("news");
  return (
    <section id="news" className="px-6 py-20 flex flex-col items-center bg-paper-alt">
      <div className="max-w-4xl w-full">
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-navy mb-10 text-center">
          News
        </h2>
        <motion.ul
          className="bg-paper border border-line rounded-lg p-6 md:p-8 shadow-sm divide-y divide-line"
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          {news.map((item) => (
            <li key={item.date + item.text} className="py-3 flex flex-col sm:flex-row sm:gap-6">
              <span className="text-sm font-medium text-gold sm:w-24 shrink-0">{item.date}</span>
              <span className="text-base text-ink-muted">{item.text}</span>
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
};

export default News;
