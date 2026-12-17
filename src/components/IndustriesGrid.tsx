"use client";

import Link from "next/link";
import { motion } from "motion/react";
import {
  HeartPulse,
  Factory,
  Zap,
  Landmark,
  GraduationCap,
  Building2,
  ShoppingBag,
  Radio,
} from "lucide-react";

const industries = [
  { name: "Healthcare & Life Sciences", icon: HeartPulse, href: "/industries#healthcare" },
  { name: "Manufacturing", icon: Factory, href: "/industries#manufacturing" },
  { name: "Energy & Utilities", icon: Zap, href: "/industries#energy" },
  { name: "Finance & Banking", icon: Landmark, href: "/industries#finance" },
  { name: "Education & Learning", icon: GraduationCap, href: "/industries#education" },
  { name: "Smart Cities", icon: Building2, href: "/industries#smart-cities" },
  { name: "Retail & Commerce", icon: ShoppingBag, href: "/industries#retail" },
  { name: "Telecom", icon: Radio, href: "/industries#telecom" },
];

export default function IndustriesGrid() {
  return (
    <section className="py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="text-2xl font-bold tracking-tight text-[#F5F7FA] sm:text-3xl">
            Industries We Transform
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {industries.map((ind, idx) => {
            const Icon = ind.icon;
            return (
              <motion.div
                key={ind.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
              >
                <Link
                  href={ind.href}
                  className="glass-card glass-card-hover flex items-center gap-4 rounded-xl p-5"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#FF781F]/30 bg-[#071426] text-[#FF781F]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-sm font-medium text-[#F5F7FA]">{ind.name}</span>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
