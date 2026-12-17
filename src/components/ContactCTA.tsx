"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

export default function ContactCTA() {
  return (
    <section className="py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#071426] p-8 sm:p-12 lg:p-16"
        >
          {/* Background Earth Horizon Image */}
          <Image
            src="/images/contact-earth.jpg"
            alt="Earth orbital horizon"
            fill
            className="object-cover object-left opacity-65"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#030914]/45 via-[#071426]/75 to-[#030914]/95" />

          <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* Left */}
            <div className="lg:col-span-7 space-y-4">
              <h2 className="text-3xl font-bold tracking-tight text-[#F5F7FA] sm:text-4xl">
                Ready to Shape a Smarter Future?
              </h2>
              <p className="max-w-xl text-sm sm:text-base text-[#A5B1C2]">
                Let&apos;s explore how TAVAS Labs can power your next breakthrough across AI
                design, simulation, optimisation, and sustainability.
              </p>
            </div>

            {/* Right */}
            <div className="lg:col-span-5 flex flex-wrap items-center gap-4 lg:justify-end">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#FF781F] px-6 py-3 text-xs font-semibold text-white shadow-[0_0_24px_rgba(255,120,31,0.4)] hover:bg-[#ff8a3d] transition-all"
              >
                Schedule a Discovery Call
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#0B192A]/80 px-6 py-3 text-xs font-semibold text-[#F5F7FA] hover:border-[#FF781F]/60 transition-all"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
