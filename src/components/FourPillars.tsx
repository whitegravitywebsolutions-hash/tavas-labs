"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { Cpu, Box, TrendingUp, Leaf, ArrowRight } from "lucide-react";

const pillars = [
  {
    title: "AI Powered Design",
    description: "Build intelligent, human-centric solutions for a smarter tomorrow.",
    icon: Cpu,
    href: "/capabilities#design",
  },
  {
    title: "Simulation",
    description: "Model, analyze, and innovate complex systems with digital-twin precision.",
    icon: Box,
    href: "/capabilities#simulation",
  },
  {
    title: "Optimisation",
    description: "Unlock greater operational efficiency, speed, and predictive performance.",
    icon: TrendingUp,
    href: "/capabilities#optimisation",
  },
  {
    title: "Sustainability",
    description: "Architect a greener, resilient, and more responsible future at scale.",
    icon: Leaf,
    href: "/capabilities#sustainability",
  },
];

export default function FourPillars() {
  return (
    <section className="py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Heading with Orange Decorative Lines */}
        <div className="mb-12 flex items-center justify-center gap-4">
          <span className="hidden sm:block h-[1px] w-16 bg-gradient-to-r from-transparent to-[#FF781F]" />
          <h2 className="text-center text-2xl font-bold tracking-tight text-[#F5F7FA] sm:text-3xl">
            Four Pillars of Transformation
          </h2>
          <span className="hidden sm:block h-[1px] w-16 bg-gradient-to-l from-transparent to-[#FF781F]" />
        </div>

        {/* 4 Equal Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="glass-card glass-card-hover group flex flex-col justify-between rounded-2xl p-7"
              >
                <div>
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl border border-[#FF781F]/30 bg-[#071426] text-[#FF781F] transition-transform duration-300 group-hover:scale-110">
                    <Icon className="h-7 w-7" />
                  </div>
                  <h3 className="mb-2.5 text-lg font-semibold text-[#F5F7FA]">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[#A5B1C2] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>

                <Link
                  href={pillar.href}
                  className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[#FF781F] transition-all group-hover:gap-2.5"
                >
                  Learn More
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
