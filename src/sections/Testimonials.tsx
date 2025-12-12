"use client";

import React, { useState } from "react";
import { faqItems, testimonialsData } from "@/src/lib/constants";
import SectionHeading from "@/src/components/SectionHeading";
import { AnimatePresence, motion } from "framer-motion";

export const Testimonials = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section className="relative min-h-screen snap-start snap-always flex items-center bg-gradient-to-b from-white via-slate-100 to-blue-100 py-24">
      <div className="container">
        <SectionHeading
          tag={testimonialsData.tag}
          title={testimonialsData.title}
          titleClassName="mt-5"
          description={testimonialsData.description}
          descriptionClassName="mt-5"
        />
        <div className="mt-12 space-y-4">
          {faqItems.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <motion.div
                key={item.question}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05, duration: 0.4 }}
                className="overflow-hidden rounded-2xl border border-white/60 bg-white/70 shadow-lg backdrop-blur"
              >
                <button
                  onClick={() => toggle(index)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-semibold text-slate-900"
                >
                  <span>{item.question}</span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-orange-500 text-white shadow-md"
                  >
                    +
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: "easeInOut" }}
                      className="px-6 pb-6"
                    >
                      <div className="rounded-xl border border-white/40 bg-white/50 p-4 text-slate-800 shadow-inner backdrop-blur">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
