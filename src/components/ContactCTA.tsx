"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Download, CheckCircle2 } from "lucide-react";

export default function ContactCTA() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  return (
    <section className="py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="rounded-3xl border border-white/15 bg-[#071426]/95 p-8 sm:p-12 lg:p-14 shadow-2xl"
        >
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Left: High-contrast text & CTAs */}
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#FF781F]/30 bg-[#0B192A] px-3.5 py-1 text-[11px] font-semibold tracking-[0.2em] text-[#FF781F] uppercase">
                Engage Us
              </div>

              <h2 className="text-3xl font-bold tracking-tight text-[#F5F7FA] sm:text-4xl leading-tight">
                Ready to Shape a <span className="text-[#FF781F]">Smarter Future?</span>
              </h2>

              <p className="max-w-xl text-sm sm:text-base text-[#A5B1C2] leading-relaxed">
                Whether you&apos;re a government body, industrial enterprise, or academic
                institution — we start every engagement with a no-obligation discovery session
                to map your problem to our methodology.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="https://wa.me/919651783692?text=Hi%20TAVAS%20Labs%2C%20I%20would%20like%20to%20schedule%20a%20discovery%20call."
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#FF781F] px-6 py-3 text-xs font-semibold text-white shadow-[0_0_24px_rgba(255,120,31,0.4)] hover:bg-[#ff8a3d] transition-all"
                >
                  Schedule a Discovery Call
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
                <Link
                  href="/capabilities"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#0B192A] px-6 py-3 text-xs font-semibold text-[#F5F7FA] hover:border-[#FF781F]/60 transition-all"
                >
                  Download Capability Brief
                  <Download className="h-3.5 w-3.5 text-[#FF781F]" />
                </Link>
              </div>
            </div>

            {/* Right: Clean Visual + Email Card */}
            <div className="lg:col-span-6 space-y-5">
              <div className="relative h-48 w-full overflow-hidden rounded-2xl border border-[#168BFF]/30 shadow-[0_0_25px_rgba(22,139,255,0.18)]">
                <Image
                  src="/images/contact-earth.jpg"
                  alt="Earth orbital horizon"
                  fill
                  className="object-cover object-center brightness-125 contrast-105"
                />
              </div>

              <div className="rounded-2xl border border-white/15 bg-[#0B192A] p-6 shadow-xl">
                {submitted ? (
                  <div className="py-4 text-center space-y-2">
                    <CheckCircle2 className="mx-auto h-9 w-9 text-[#FF781F]" />
                    <h3 className="text-base font-semibold text-[#F5F7FA]">Brief on the way</h3>
                    <p className="text-xs text-[#A5B1C2]">
                      We&apos;ve received <span className="text-[#F5F7FA]">{email}</span> and will
                      reach out within 24 hours.
                    </p>
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (email.trim()) setSubmitted(true);
                    }}
                    className="space-y-3.5"
                  >
                    <div>
                      <h3 className="text-base font-semibold text-[#F5F7FA]">Leave your email</h3>
                      <p className="mt-1 text-xs text-[#A5B1C2]">
                        We&apos;ll send you a brief on how TAVAS Labs approaches challenges in your sector.
                      </p>
                    </div>
                    <div className="flex flex-col gap-3 sm:flex-row">
                      <input
                        required
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="your@email.com"
                        className="w-full rounded-xl border border-white/15 bg-[#071426] px-4 py-2.5 text-sm text-[#F5F7FA] placeholder-[#A5B1C2]/50 focus:border-[#FF781F] focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="shrink-0 rounded-xl bg-[#FF781F] px-5 py-2.5 text-xs font-semibold text-white shadow-[0_0_18px_rgba(255,120,31,0.35)] hover:bg-[#ff8a3d] transition-all"
                      >
                        Get in touch
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
