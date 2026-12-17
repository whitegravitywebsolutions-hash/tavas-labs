"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "What does TAVAS Labs specialize in?",
    answer:
      "TAVAS Labs specializes in Civilizational Intelligence—combining AI Powered Design, Digital-Twin Simulation, Predictive Optimisation, and Sustainability Engineering to help governments, enterprises, and academic institutions solve complex, high-stakes challenges.",
  },
  {
    question: "How does the 5C Strategy guide your AI implementations?",
    answer:
      "Our 5C Strategy—Curiosity, Compassion, Creativity, Communication, and Collaboration—ensures that every intelligent system we design is human-centric, transparent, ethically aligned, and engineered for measurable real-world impact.",
  },
  {
    question: "What is TAVAS NEXUS Consulting?",
    answer:
      "TAVAS NEXUS is our strategic advisory and implementation arm. We partner with leadership teams from AI readiness validation and roadmap design through to full-scale platform deployment and capability building.",
  },
  {
    question: "Which engagement models do you offer?",
    answer:
      "We offer three flexible engagement models: Retained (ongoing AI advisory and architecture oversight), Projects (fixed-scope, milestone-driven delivery), and Outcome Partnership (shared-value collaboration tied directly to operational KPIs).",
  },
  {
    question: "How can we schedule a discovery call with TAVAS Labs?",
    answer:
      "You can click 'Schedule a Discovery Call' anywhere on the site or visit our Contact page to share your organization's goals. Our team will set up a no-obligation discovery session to map your problem to our methodology.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-16 lg:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center space-y-3">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#FF781F] uppercase">
            FAQ
          </p>
          <h2 className="text-2xl font-bold tracking-tight text-[#F5F7FA] sm:text-3xl">
            Frequently Asked Questions
          </h2>
          <p className="mx-auto max-w-xl text-sm text-[#A5B1C2]">
            Everything you need to know about our capabilities, strategy, and engagement models.
          </p>
        </div>

        <div className="space-y-3.5">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={faq.question}
                className={`glass-card rounded-2xl transition-colors duration-300 ${
                  isOpen ? "border-[#FF781F]/50" : "border-white/10"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="text-sm sm:text-base font-semibold text-[#F5F7FA]">
                    {faq.question}
                  </span>
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
                      isOpen
                        ? "border-[#FF781F] bg-[#FF781F] text-white"
                        : "border-white/15 bg-[#071426] text-[#A5B1C2]"
                    }`}
                  >
                    {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-5 text-xs sm:text-sm text-[#A5B1C2] leading-relaxed">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
