"use client";

import Link from "next/link";
import { Cpu, Box, TrendingUp, Leaf } from "lucide-react";
import { motion } from "motion/react";

const items = [
  { label: "AI Powered Design", icon: Cpu, href: "/capabilities#design" },
  { label: "Simulation", icon: Box, href: "/capabilities#simulation" },
  { label: "Optimisation", icon: TrendingUp, href: "/capabilities#optimisation" },
  { label: "Sustainability", icon: Leaf, href: "/capabilities#sustainability" },
];

export default function CapabilitiesStrip() {
  return (
    <section className="relative z-10 mx-auto -mt-4 max-w-6xl px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
        className="glass-card grid grid-cols-2 divide-y divide-white/10 sm:grid-cols-4 sm:divide-y-0 sm:divide-x rounded-2xl overflow-hidden shadow-2xl"
      >
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.label}
              href={item.href}
              className="group flex items-center justify-center gap-3 px-4 py-5 transition-colors hover:bg-white/[0.04]"
            >
              <Icon className="h-5 w-5 text-[#FF781F] transition-transform duration-300 group-hover:scale-110" />
              <span className="text-xs sm:text-sm font-medium text-[#F5F7FA] group-hover:text-[#FF781F] transition-colors">
                {item.label}
              </span>
            </Link>
          );
        })}
      </motion.div>
    </section>
  );
}
