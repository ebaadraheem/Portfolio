"use client";

import React from "react";
import { motion } from "framer-motion";
import useReveal from "./useReveal";

const publications = [
  {
    title:
      "Token Savings Are Not Free: Retention and Call Costs of Different Memory Strategies",
    role: "First Author",
    meta: "With Dr. Ghulam Mustafa · Under review, EACL 2027 Student Research Workshop",
    summary:
      "A controlled comparison of four LLM-agent memory strategies: full history, hierarchical memory, retrieval and rolling summary. An answerability audit showed that only 40 of 200 test questions could actually be answered from the conversation the model saw. On those questions, full history retained about 73% of facts under lenient scoring (62% under strict scoring). Hierarchical memory performed similarly (−2.3 points, 95% CI [−10.1, 4.2]) while using 34.8% fewer context tokens, but needed 1.7× more model calls; retrieval and rolling summary saved more tokens but lost 15–20 points of retention.",
    // note:
    //   "An earlier version appeared on SSRN as “Context Collapse in Long-Horizon Agents: Benchmarking Hierarchical Memory against RAG and Summarization.”",
    links: [
      { label: "Preprint (SSRN)", href: "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=6976218" },
      { label: "Code", href: "https://github.com/ebaadraheem/Context-Collapse_Research" },
    ],
  },
  {
    title:
      "Does Quantization Change Small Language Models' Responses to Misleading Context?",
    role: "Co-Author",
    meta: "Advisor: Dr. Ghulam Mustafa · Under review, EACL 2027 Student Research Workshop",
    summary:
      "A matched study of whether post-training quantization (BF16, 8-bit, 4-bit) changes how five small instruction-tuned models respond to misleading hints in multiple-choice questions. Using question-clustered GEE models and cluster-bootstrap inference, we find no detectable effect of precision on unfaithful reasoning across 1,728 matched responses (34.0%, 35.9% and 36.5%). How the hint was framed mattered instead: a hint from an authority figure produced a rate about 8.3 points higher than a hint claiming the model had chosen the answer earlier, an effect that held after a full-text audit of answer extraction.",
    links: [{ label: "Preprint (SSRN)", href: "https://papers.ssrn.com/abstract=7215718" }],
  },
];

const Publications = () => {
  const isVisible = useReveal("publications");

  return (
    <section id="publications" className="px-6 py-24 flex flex-col items-center bg-paper-alt">
      <div className="max-w-4xl w-full">
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-navy mb-12 text-center">
          Publications &amp; Preprints
        </h2>

        <div className="flex flex-col gap-8">
          {publications.map((pub, idx) => (
            <motion.div
              key={pub.title}
              className="bg-paper border border-line rounded-lg p-6 md:p-8 shadow-sm"
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
            >
              <h3 className="text-xl md:text-2xl font-serif font-semibold text-navy leading-snug">
                {pub.title}
              </h3>
              <p className="mt-2 text-sm text-gold font-medium">{pub.role}</p>
              <p className="text-sm text-ink-muted mt-1">{pub.meta}</p>
              <p className="mt-4 text-base text-ink-muted leading-relaxed">{pub.summary}</p>
              {pub.note && <p className="mt-3 text-sm italic text-ink-muted">{pub.note}</p>}
              <div className="mt-5 flex flex-wrap gap-4">
                {pub.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="text-navy font-medium underline decoration-gold decoration-2 underline-offset-4 hover:text-gold transition-all"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Publications;
