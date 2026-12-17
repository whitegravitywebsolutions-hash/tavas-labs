"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, Mail, MapPin } from "lucide-react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="pt-28 pb-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-12">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#FF781F] uppercase">
            Contact Us
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-[#F5F7FA] sm:text-5xl">
            Schedule a Discovery Call
          </h1>
          <p className="mx-auto max-w-xl text-base text-[#A5B1C2]">
            Tell us about your organization&apos;s goals and our team will get back to you.
          </p>
        </div>

        <div className="glass-card rounded-3xl p-8 sm:p-10">
          {submitted ? (
            <div className="py-12 text-center space-y-4">
              <CheckCircle2 className="mx-auto h-12 w-12 text-[#FF781F]" />
              <h2 className="text-2xl font-bold text-[#F5F7FA]">Request Received</h2>
              <p className="text-sm text-[#A5B1C2]">
                Thank you for reaching out to TAVAS Labs. We will contact you shortly.
              </p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
              className="space-y-6"
            >
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-xs font-medium text-[#A5B1C2]">
                    Full Name
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="Alex Mercer"
                    className="w-full rounded-xl border border-white/10 bg-[#071426] px-4 py-3 text-sm text-[#F5F7FA] placeholder-[#A5B1C2]/50 focus:border-[#FF781F] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-xs font-medium text-[#A5B1C2]">
                    Work Email
                  </label>
                  <input
                    required
                    type="email"
                    placeholder="alex@organization.com"
                    className="w-full rounded-xl border border-white/10 bg-[#071426] px-4 py-3 text-sm text-[#F5F7FA] placeholder-[#A5B1C2]/50 focus:border-[#FF781F] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-xs font-medium text-[#A5B1C2]">
                  Message
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="How can TAVAS Labs help your organization?"
                  className="w-full rounded-xl border border-white/10 bg-[#071426] px-4 py-3 text-sm text-[#F5F7FA] placeholder-[#A5B1C2]/50 focus:border-[#FF781F] focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <div className="flex items-center gap-5 text-xs text-[#A5B1C2]">
                  <span className="inline-flex items-center gap-1.5">
                    <Mail className="h-4 w-4 text-[#FF781F]" /> hello@tavaslabs.com
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-4 w-4 text-[#168BFF]" /> Global
                  </span>
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-[#FF781F] px-6 py-3 text-xs font-semibold text-white shadow-[0_0_20px_rgba(255,120,31,0.35)] hover:bg-[#ff8a3d] transition-all"
                >
                  Send Request
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
