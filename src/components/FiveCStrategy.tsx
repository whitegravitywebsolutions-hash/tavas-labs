"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, Play, Sparkles, Heart, Lightbulb, MessageSquare, Users } from "lucide-react";

const nodes = [
  {
    label: "Curiosity",
    icon: Sparkles,
    x: "50%",
    y: "8%",
    title: "Curiosity — Questioning the Status Quo",
    description:
      "Continuous inquiry into emerging regulations, technologies, and market shifts to uncover hidden opportunities.",
    points: [
      "Data-driven AI analytics for early signal detection",
      "Deep domain exploration across science and industry",
    ],
  },
  {
    label: "Creativity",
    icon: Lightbulb,
    x: "88%",
    y: "38%",
    title: "Creativity — Architecting Novel Solutions",
    description:
      "Combining generative AI, digital-twin simulation, and human ingenuity to design breakthroughs that scale.",
    points: [
      "AI-powered co-creation from ideation to prototype",
      "First-principles engineering for complex systems",
    ],
  },
  {
    label: "Collaboration",
    icon: Users,
    x: "76%",
    y: "84%",
    title: "Collaboration — Unified Ecosystems",
    description:
      "Bridging governments, enterprises, and academia into cohesive, high-trust innovation networks.",
    points: [
      "Cross-sector alliances and shared intelligence",
      "Seamless integration with your internal teams",
    ],
  },
  {
    label: "Communication",
    icon: MessageSquare,
    x: "24%",
    y: "84%",
    title: "Communication — Clarity at Scale",
    description:
      "Translating complex models and telemetry into clear, actionable narratives for decision-makers.",
    points: [
      "Transparent, explainable AI dashboards",
      "Aligned roadmaps from strategy to execution",
    ],
  },
  {
    label: "Compassion",
    icon: Heart,
    x: "12%",
    y: "38%",
    title: "Compassion — Human-Centric Purpose",
    description:
      "Ensuring every intelligent system we build serves humanity, sustainability, and long-term societal resilience.",
    points: [
      "Ethical, responsible AI governance by design",
      "Net-zero and sustainability-first engineering",
    ],
  },
];

export default function FiveCStrategy() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % nodes.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  const activeNode = nodes[activeIndex];
  const ActiveIcon = activeNode.icon;

  return (
    <section className="relative py-20 lg:py-28 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-4 space-y-5"
          >
            <p className="text-xs font-semibold tracking-[0.2em] text-[#FF781F] uppercase">
              Our Strategy
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-[#F5F7FA] sm:text-4xl leading-tight">
              AI brings <br />
              <span className="text-[#FF781F]">Infinite Opportunities</span>
            </h2>
            <p className="text-sm sm:text-base text-[#A5B1C2] leading-relaxed">
              Is your organization AI ready? We align human-centric values with deep engineering
              to unlock civilizational-scale intelligence.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#FF781F] px-5 py-2.5 text-xs font-semibold text-white shadow-[0_0_20px_rgba(255,120,31,0.3)] hover:bg-[#ff8a3d] transition-all"
              >
                Validate with TAVAS
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0B192A]/70 px-5 py-2.5 text-xs font-semibold text-[#F5F7FA] hover:border-[#FF781F]/50 transition-all"
              >
                Learn More
                <Play className="h-3 w-3 text-[#FF781F]" />
              </Link>
            </div>
          </motion.div>

          {/* Center: Interactive 5C Circular Visualization */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-4 flex justify-center"
          >
            <div className="relative h-[360px] w-[360px] sm:h-[400px] sm:w-[400px]">
              <svg viewBox="0 0 360 360" className="absolute inset-0 h-full w-full" fill="none">
                <circle
                  cx="180"
                  cy="180"
                  r="132"
                  stroke="url(#fiveCGrad)"
                  strokeWidth="1.5"
                  strokeDasharray="6 6"
                  className="animate-[spin_32s_linear_infinite]"
                  style={{ transformOrigin: "180px 180px" }}
                />
                <line x1="180" y1="180" x2="180" y2="36" stroke="rgba(255,120,31,0.35)" strokeWidth="1.2" />
                <line x1="180" y1="180" x2="46" y2="136" stroke="rgba(22,139,255,0.35)" strokeWidth="1.2" />
                <line x1="180" y1="180" x2="314" y2="136" stroke="rgba(22,139,255,0.35)" strokeWidth="1.2" />
                <line x1="180" y1="180" x2="88" y2="298" stroke="rgba(255,120,31,0.35)" strokeWidth="1.2" />
                <line x1="180" y1="180" x2="272" y2="298" stroke="rgba(255,120,31,0.35)" strokeWidth="1.2" />
                <defs>
                  <linearGradient id="fiveCGrad" x1="0" y1="0" x2="360" y2="360" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#FF781F" />
                    <stop offset="0.5" stopColor="#168BFF" />
                    <stop offset="1" stopColor="#FF781F" />
                  </linearGradient>
                </defs>
              </svg>

              {/* Center 5C Badge */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-24 w-24 flex-col items-center justify-center rounded-full border border-[#FF781F]/50 bg-[#0B192A]/95 shadow-[0_0_35px_rgba(255,120,31,0.25)]">
                <span className="text-2xl font-bold text-[#F5F7FA]">5C</span>
                <span className="text-[10px] uppercase tracking-widest text-[#FF781F]">Strategy</span>
              </div>

              {/* 5 Interactive Nodes */}
              {nodes.map((node, idx) => {
                const Icon = node.icon;
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={node.label}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    style={{ left: node.x, top: node.y }}
                    className="group absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1.5 focus:outline-none"
                  >
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-full border transition-all duration-300 ${
                        isActive
                          ? "scale-115 border-[#FF781F] bg-[#FF781F] text-white shadow-[0_0_24px_rgba(255,120,31,0.55)]"
                          : "border-white/20 bg-[#071426] text-[#FF781F] hover:scale-110 hover:border-[#FF781F]"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span
                      className={`text-xs sm:text-sm font-medium whitespace-nowrap transition-colors ${
                        isActive ? "text-[#FF781F]" : "text-[#F5F7FA]"
                      }`}
                    >
                      {node.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Right: Dynamic Active 5C Content */}
          <div className="lg:col-span-4 lg:pl-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeNode.label}
                initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="glass-card rounded-2xl border border-white/10 p-6 space-y-4"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#FF781F]/40 bg-[#071426] text-[#FF781F]">
                    <ActiveIcon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-bold text-[#F5F7FA]">{activeNode.title}</h3>
                </div>
                <p className="text-sm text-[#A5B1C2] leading-relaxed">
                  {activeNode.description}
                </p>
                <ul className="space-y-2 pt-1">
                  {activeNode.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2 text-xs text-[#F5F7FA]/90">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF781F]" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
