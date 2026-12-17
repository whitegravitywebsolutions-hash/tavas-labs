"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "motion/react";
import gsap from "gsap";
import { ArrowRight, Search } from "lucide-react";

const EarthGlobe = dynamic(() => import("./EarthGlobe"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[360px] w-full items-center justify-center sm:h-[440px] lg:h-[520px]">
      <div className="h-48 w-48 animate-pulse rounded-full border border-[#168BFF]/30 bg-[#071426]/60" />
    </div>
  ),
});

const rotatingWords = ["Design", "Simulation", "Optimisation", "Sustainability"];

export default function HeroSection() {
  const [wordIndex, setWordIndex] = useState(0);
  const [query, setQuery] = useState("");
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const heroRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % rotatingWords.length);
    }, 2600);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-stagger", {
        y: 24,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        delay: 1.9,
      });
    }, heroRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative overflow-hidden pt-28 pb-16 sm:pt-32 lg:pt-36 lg:pb-24 network-grid-bg"
    >
      {/* Top ambient glow */}
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(22,139,255,0.14)_0%,transparent_70%)] blur-3xl" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="hero-stagger inline-flex items-center gap-2 rounded-full border border-[#168BFF]/30 bg-[#071426]/80 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.2em] text-[#168BFF] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF781F] animate-pulse" />
              Civilizational Intelligence
            </div>

            <h1 className="hero-stagger text-5xl font-bold tracking-tight text-[#F5F7FA] sm:text-6xl lg:text-7xl leading-[1.08]">
              Intelligence by{" "}
              <span className="relative inline-block min-w-[220px] sm:min-w-[280px] text-[#FF781F]">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={rotatingWords[wordIndex]}
                    initial={{ opacity: 0, y: 18, filter: "blur(4px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, y: -18, filter: "blur(4px)" }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="inline-block"
                  >
                    {rotatingWords[wordIndex]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </h1>

            <p className="hero-stagger max-w-xl text-base text-[#A5B1C2] sm:text-lg leading-relaxed">
              Technology that connects Knowledge, People &amp; Progress. AI and digital companions
              for governments, industries, and academia.
            </p>

            {/* Search / Explore Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (query.trim()) {
                  window.location.href = `/capabilities?q=${encodeURIComponent(query)}`;
                }
              }}
              className="hero-stagger flex max-w-md items-center rounded-full border border-white/15 bg-[#071426]/90 p-1.5 pl-4 backdrop-blur-md focus-within:border-[#FF781F]/60 transition-colors"
            >
              <Search className="h-4 w-4 text-[#A5B1C2] shrink-0" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Explore TAVAS Labs..."
                className="w-full bg-transparent px-3 py-2 text-sm text-[#F5F7FA] placeholder-[#A5B1C2]/60 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Explore"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FF781F] text-white shadow-[0_0_15px_rgba(255,120,31,0.4)] transition-transform hover:scale-105"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>

            {/* Four capability links */}
            <div className="hero-stagger flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs font-medium text-[#A5B1C2]">
              {rotatingWords.map((item, idx) => (
                <Link
                  key={item}
                  href={`/capabilities#${item.toLowerCase()}`}
                  onMouseEnter={() => setWordIndex(idx)}
                  className={`flex items-center gap-1.5 transition-colors hover:text-[#F5F7FA] ${
                    wordIndex === idx ? "text-[#FF781F]" : ""
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full transition-colors ${
                      wordIndex === idx ? "bg-[#FF781F]" : "bg-[#FF781F]/40"
                    }`}
                  />
                  {item}
                </Link>
              ))}
            </div>
          </div>

          {/* Right Column: Interactive Hero Chip Video */}
          <div
            className="lg:col-span-6 [perspective:1000px]"
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const x = ((e.clientX - rect.left) / rect.width - 0.5) * 18;
              const y = ((e.clientY - rect.top) / rect.height - 0.5) * -18;
              setTilt({ x, y });
            }}
            onMouseLeave={() => setTilt({ x: 0, y: 0 })}
          >
            <motion.div
              animate={{
                y: [0, -10, 0],
                rotateX: tilt.y,
                rotateY: tilt.x,
              }}
              transition={{
                y: { duration: 4, repeat: Infinity, ease: "easeInOut" },
                rotateX: { type: "spring", stiffness: 140, damping: 18 },
                rotateY: { type: "spring", stiffness: 140, damping: 18 },
              }}
              className="relative h-[400px] w-full sm:h-[480px] lg:h-[560px] mix-blend-screen"
            >
              <video
                ref={videoRef}
                src="/videos/tavas-hero.mp4"
                autoPlay
                loop
                muted
                playsInline
                onLoadedMetadata={(e) => {
                  e.currentTarget.currentTime = 3;
                }}
                onTimeUpdate={(e) => {
                  if (e.currentTarget.currentTime < 3) {
                    e.currentTarget.currentTime = 3;
                  }
                }}
                className="hero-chip-video h-full w-full scale-125 object-contain"
              />
            </motion.div>
          </div>
        </div>

        {/* Centered Animated Scroll Indicator */}
        <div className="mt-8 flex justify-center">
          <div className="flex h-10 w-6 items-start justify-center rounded-full border border-white/25 bg-[#071426]/60 p-1.5">
            <motion.span
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              className="h-2 w-1.5 rounded-full bg-[#FF781F]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
