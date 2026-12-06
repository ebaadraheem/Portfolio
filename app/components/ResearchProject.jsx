"use client";

import React from "react";
import { motion } from "framer-motion";
import useReveal from "./useReveal";

const Card = ({ children, delay = 0, isVisible }) => (
  <motion.div
    className="bg-paper-alt border border-line rounded-lg p-6 md:p-8 shadow-sm"
    initial={{ opacity: 0, y: 30 }}
    animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
    transition={{ duration: 0.6, delay }}
  >
    {children}
  </motion.div>
);

const ResearchProject = () => {
  const isVisible = useReveal("research");

  return (
    <section id="research" className="px-6 py-24 flex flex-col items-center bg-paper">
      <div className="max-w-4xl w-full">
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-navy mb-12 text-center">
          Ongoing &amp; Independent Research
        </h2>

        <div className="flex flex-col gap-8">
          <Card isVisible={isVisible}>
            <h3 className="text-xl md:text-2xl font-serif font-semibold text-navy leading-snug">
              Predicting Step Failures in Local Multi-Agent LLM Systems
            </h3>
            <p className="mt-2 text-sm text-gold font-medium">
              Ongoing &middot; Advisor: Dr. Asad Abbas &middot; Since September 2026
            </p>
            <p className="mt-4 text-base text-ink-muted leading-relaxed">
              A lightweight supervisor that predicts, before each tool call,
              whether an agent&rsquo;s next step will fail, so the system can
              skip likely failures and save computation, latency and energy.
              The predictor learns from agent trajectories and token
              log-probabilities, and the whole system runs locally so private
              data never leaves the machine. I am evaluating it on SWE-bench
              and FRAMES, measuring failed steps caught, useful steps wrongly
              skipped, and compute saved. 
            </p>
          </Card>

          <Card isVisible={isVisible} delay={0.15}>
            <h3 className="text-xl md:text-2xl font-serif font-semibold text-navy leading-snug">
              GPT-Urdu &mdash; Character-Level Decoder-Only Transformer Trained
              from Scratch on Urdu Poetry
            </h3>
            <p className="mt-2 text-sm text-gold font-medium">Self-Directed Research</p>

            <p className="mt-4 text-base text-ink-muted leading-relaxed">
              A decoder-only Transformer language model implemented entirely
              from scratch in PyTorch &mdash; causal multi-head self-attention,
              pre-norm residual connections, learned positional embeddings, and
              the full autoregressive training loop &mdash; rather than
              fine-tuning an existing checkpoint. Trained a compact 3.2M-parameter,
              6-layer / 8-head model at the character level (59-character Urdu
              vocabulary, no subword tokenizer) on the Urdu Ghazals Rekhta
              poetry corpus.
            </p>

            <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
              {[
                ["3.2M", "Parameters"],
                ["6 / 8", "Layers / Heads"],
                ["2.43", "Bits/Char (held-out)"],
                ["5.88", "Random Baseline"],
              ].map(([v, l]) => (
                <div key={l}>
                  <div className="text-xl font-serif font-bold text-navy">{v}</div>
                  <div className="text-xs text-ink-muted mt-1">{l}</div>
                </div>
              ))}
            </div>

            <p className="mt-6 text-base text-ink-muted leading-relaxed">
              Held-out compression reaches ~2.43 bits/character versus a
              5.88-bit random baseline after 10,000 training steps, with nearly
              identical validation and test loss &mdash; evidence the model
              learned real structure in Urdu script rather than memorizing the
              training data. Motivated by Urdu&rsquo;s under-representation in
              mainstream NLP research and its right-to-left Perso-Arabic script.
            </p>

            <div className="mt-5">
              <a
                href="https://github.com/ebaadraheem/GPT-Urdu"
                target="_blank"
                rel="noreferrer"
                className="text-navy font-medium underline decoration-gold decoration-2 underline-offset-4 hover:text-gold transition-all"
              >
                Code
              </a>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default ResearchProject;
