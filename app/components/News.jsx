"use client";
import { motion } from "framer-motion";
import useReveal from "./useReveal";


const News = ({ items = [] }) => {
  const isVisible = useReveal("news");
  if (!items.length) return null;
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
          {items.map((item) => (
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
