"use client";

import React from "react";
import { motion } from "framer-motion";
import useReveal from "./useReveal";

const experience = [
  {
    role: "Software Engineer (Remote)",
    org: "TugOnn Schweiz · Switzerland",
    dates: "Jan 2026 – Jun 2026",
    text: "Software engineering with a focus on AI-powered product features, working remotely with a Swiss team across time zones.",
  },
  {
    role: "Teaching Assistant",
    org: "University of the Punjab, Gujranwala Campus",
    dates: "Sep 2025 – Jan 2026",
    text: "Teaching assistant to Dr. Saad Ahmad Khan for the undergraduate Theory of Automata course.",
  },
  {
    role: "Software Engineer Intern",
    org: "Technic Mentors · Pakistan",
    dates: "Jun 2025 – Aug 2025",
    text: "Integrated LLM-based agents into client products, including a conversational agent for a tiles-industry point-of-sale system, alongside web development work.",
  },
];

const certifications = [
  { name: "Microsoft Certified: Azure Developer Associate (AZ-204)", date: "Oct 2025" },
  { name: "Machine Learning Specialization — Stanford & DeepLearning.AI (Coursera)", date: "Jun 2025" },
];

const Experience = () => {
  const isVisible = useReveal("experience");

  return (
    <section id="experience" className="px-6 py-24 flex flex-col items-center bg-paper-alt">
      <div className="max-w-4xl w-full">
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-navy mb-12 text-center">
          Experience &amp; Education
        </h2>

        <motion.div
          className="flex flex-col gap-6"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
        >
          {experience.map((item) => (
            <div key={item.role} className="border-l-2 border-gold pl-5">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-1">
                <h3 className="text-lg font-serif font-semibold text-navy">{item.role}</h3>
                <span className="text-sm text-ink-muted">{item.dates}</span>
              </div>
              <p className="text-sm text-gold font-medium">{item.org}</p>
              <p className="mt-2 text-base text-ink-muted leading-relaxed">{item.text}</p>
            </div>
          ))}
        </motion.div>

        <motion.div
          className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          <div className="bg-paper border border-line rounded-lg p-6 shadow-sm">
            <h3 className="text-xl font-serif font-semibold text-navy mb-3">Education</h3>
            <p className="font-medium text-ink">B.S. Computer Science</p>
            <p className="text-sm text-gold font-medium">University of the Punjab, Gujranwala Campus</p>
            <p className="mt-2 text-sm text-ink-muted">2023 – 2027 (expected June 2027)</p>
            <p className="text-sm text-ink-muted">CGPA: 3.59 / 4.00</p>
          </div>
          <div className="bg-paper border border-line rounded-lg p-6 shadow-sm">
            <h3 className="text-xl font-serif font-semibold text-navy mb-3">Certifications</h3>
            <ul className="space-y-3">
              {certifications.map((c) => (
                <li key={c.name}>
                  <p className="text-sm text-ink">{c.name}</p>
                  <p className="text-xs text-ink-muted">{c.date}</p>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        <p className="mt-8 text-sm text-ink-muted text-center">
          Service: LQAS Supervisor, National Polio Immunization Campaign, Gujranwala (Feb 2025).
        </p>
      </div>
    </section>
  );
};

export default Experience;
