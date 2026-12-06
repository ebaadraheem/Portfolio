"use client";

import React from "react";
import { motion } from "framer-motion";
import useReveal from "./useReveal";

const interests = [
  "Reliability of LLM Agents",
  "Agent Memory & Long-Horizon Context",
  "Reasoning Faithfulness under Misleading Context",
  "Quantization & Efficient Local Inference",
  "Failure Prediction for Multi-Agent Systems",
  "Low-Resource Language Modeling",
];

const toolkit = [
  "Python",
  "PyTorch",
  "Hugging Face Transformers",
  "LangGraph",
  "LangChain",
  "GEE / Clustered Statistical Modeling",
  "Azure",
  "Jupitor Notebook",
  "AWS",
  "Docker",
];

const About = () => {
  const isVisible = useReveal("about");

  return (
    <section id="about" className="px-6 py-24 flex flex-col items-center justify-center bg-paper">
      <div className="max-w-4xl w-full">
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-navy mb-8 text-center">
          About
        </h2>

        <motion.div
          className="text-lg md:text-xl leading-relaxed text-ink-muted text-center max-w-3xl mx-auto space-y-5"
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <p>
            I&rsquo;m a final-year Computer Science undergraduate at the
            University of the Punjab, graduating in June
            2027. My research focuses on the reliability of LLM agents, how
            well they retain information over long conversations, how their
            reasoning responds to misleading context and quantization, and
            whether we can predict an agent&rsquo;s failures before they
            happen.
          </p>
         
        </motion.div>

        <motion.div
          className="mt-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          <h3 className="text-xl font-serif font-semibold text-navy mb-4 text-center">
            Research Interests
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {interests.map((item) => (
              <span
                key={item}
                className="px-4 py-2 border border-line rounded-full text-sm md:text-base text-ink bg-paper-alt"
              >
                {item}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="mt-14"
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <h3 className="text-xl font-serif font-semibold text-navy mb-4 text-center">
            Toolkit
          </h3>
          <div className="flex flex-wrap justify-center gap-2">
            {toolkit.map((tool) => (
              <span
                key={tool}
                className="px-3 py-1.5 text-sm rounded-md bg-navy/5 text-navy border border-navy/15"
              >
                {tool}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
