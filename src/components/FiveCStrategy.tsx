"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Play, Sparkles, Heart, Lightbulb, MessageSquare, Users } from "lucide-react";

const nodes = [
  { label: "Curiosity", icon: Sparkles, x: "50%", y: "8%" },
  { label: "Compassion", icon: Heart, x: "12%", y: "38%" },
  { label: "Creativity", icon: Lightbulb, x: "88%", y: "38%" },
  { label: "Communication", icon: MessageSquare, x: "24%", y: "84%" },
  { label: "Collaboration", icon: Users, x: "76%", y: "84%" },
];

export default function FiveCStrategy() {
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

          {/* Center: 5C Circular Visualization */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-4 flex justify-center"
          >
            <div className="relative h-[360px] w-[360px] sm:h-[400px] sm:w-[400px]">
              {/* Connecting SVG */}
              <svg
                viewBox="0 0 360 360"
                className="absolute inset-0 h-full w-full"
                fill="none"
              >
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
                {/* Lines from center to 5 nodes */}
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

              {/* 5 Nodes */}
              {nodes.map((node) => {
                const Icon = node.icon;
                return (
                  <div
                    key={node.label}
                    style={{ left: node.x, top: node.y }}
                    className="group absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1.5"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-[#071426] text-[#FF781F] shadow-lg transition-all group-hover:scale-110 group-hover:border-[#FF781F]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-xs sm:text-sm font-medium text-[#F5F7FA] whitespace-nowrap">
                      {node.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Right */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-4 space-y-4 lg:pl-6"
          >
            <h3 className="text-2xl font-bold text-[#F5F7FA]">
              Build a Smarter Tomorrow
            </h3>
            <p className="text-sm text-[#A5B1C2] leading-relaxed">
              Fueling innovation through Curiosity, Creativity, Collaboration, Communication, and
              Compassion—ensuring every intelligent system serves humanity with purpose.
            </p>
            <div className="h-[2px] w-16 rounded-full bg-gradient-to-r from-[#FF781F] to-[#168BFF]" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
