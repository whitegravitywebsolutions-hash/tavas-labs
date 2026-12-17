"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ShieldCheck, Layers, Handshake, ArrowRight } from "lucide-react";

const models = [
  {
    name: "Retained",
    description:
      "Dedicated ongoing AI advisory, architecture oversight, and continuous optimization.",
    icon: ShieldCheck,
    highlighted: false,
  },
  {
    name: "Projects",
    description:
      "Fixed-scope, milestone-driven delivery for targeted platforms, simulations, and deployments.",
    icon: Layers,
    highlighted: true,
  },
  {
    name: "Outcome Partnership",
    description:
      "Shared-value collaboration aligned directly to measurable operational and strategic KPIs.",
    icon: Handshake,
    highlighted: false,
  },
];

export default function EngagementModels() {
  return (
    <section className="py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="text-2xl font-bold tracking-tight text-[#F5F7FA] sm:text-3xl">
            Engagement Models
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {models.map((model, idx) => {
            const Icon = model.icon;
            return (
              <motion.div
                key={model.name}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className={`glass-card glass-card-hover flex flex-col justify-between rounded-2xl p-6 ${
                  model.highlighted ? "border-[#FF781F]/60" : ""
                }`}
              >
                <div>
                  <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl border border-[#FF781F]/30 bg-[#071426] text-[#FF781F]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mb-2.5 text-lg font-semibold text-[#F5F7FA]">{model.name}</h3>
                  <p className="text-sm text-[#A5B1C2] leading-relaxed">{model.description}</p>
                </div>
                <Link
                  href="/contact"
                  className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[#FF781F]"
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
