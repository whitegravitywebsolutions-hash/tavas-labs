"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

const sectors = [
  {
    title: "Government & Public Sector",
    image: "/images/serve-government.jpg",
    href: "/industries#government",
  },
  {
    title: "Industry & Enterprise",
    image: "/images/serve-industry.jpg",
    href: "/industries#manufacturing",
  },
  {
    title: "Academia & Research",
    image: "/images/serve-academia.jpg",
    href: "/industries#education",
  },
];

export default function WhoWeServe() {
  return (
    <section className="py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="text-2xl font-bold tracking-tight text-[#F5F7FA] sm:text-3xl">
            Who We Serve
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {sectors.map((sector, idx) => (
            <motion.div
              key={sector.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
            >
              <Link
                href={sector.href}
                className="group relative block h-64 overflow-hidden rounded-2xl border border-white/10 transition-colors hover:border-[#FF781F]/60"
              >
                <Image
                  src={sector.image}
                  alt={sector.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#030914]/85 via-[#030914]/20 to-transparent transition-opacity duration-300 group-hover:opacity-70" />
                <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between p-5">
                  <h3 className="text-base font-semibold text-[#F5F7FA]">
                    {sector.title}
                  </h3>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FF781F] text-white transition-transform group-hover:translate-x-1">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
