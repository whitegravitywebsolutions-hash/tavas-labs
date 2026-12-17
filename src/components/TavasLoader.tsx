"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

export default function TavasLoader() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const duration = prefersReducedMotion ? 300 : 1850;
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, duration);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="tavas-loader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            y: "-100%",
            transition: { duration: 0.75, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#030914] overflow-hidden"
          aria-label="Loading TAVAS Labs"
        >
          {/* Subtle radial glow */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(22,139,255,0.12)_0%,rgba(255,120,31,0.06)_35%,transparent_70%)]" />

          {/* Refract-style geometric TAVAS monogram */}
          <div className="relative flex flex-col items-center">
            <motion.svg
              width="120"
              height="120"
              viewBox="0 0 120 120"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="drop-shadow-[0_0_24px_rgba(255,120,31,0.35)]"
            >
              {/* Outer orbital ring */}
              <motion.circle
                cx="60"
                cy="60"
                r="52"
                stroke="url(#tavasGrad)"
                strokeWidth="2"
                strokeLinecap="round"
                initial={{ pathLength: 0, rotate: -90 }}
                animate={{ pathLength: 1, rotate: 0 }}
                transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              />
              {/* Inner geometric T */}
              <motion.path
                d="M32 40H88M60 40V86"
                stroke="#F5F7FA"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              />
              {/* Orange accent node */}
              <motion.circle
                cx="60"
                cy="86"
                r="4.5"
                fill="#FF781F"
                initial={{ scale: 0 }}
                animate={{ scale: [0, 1.3, 1] }}
                transition={{ duration: 0.45, delay: 0.9 }}
              />
              <defs>
                <linearGradient id="tavasGrad" x1="8" y1="8" x2="112" y2="112" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#FF781F" />
                  <stop offset="0.55" stopColor="#168BFF" />
                  <stop offset="1" stopColor="#FF781F" />
                </linearGradient>
              </defs>
            </motion.svg>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.55 }}
              className="mt-5 flex items-center gap-2 tracking-[0.35em] text-sm font-semibold text-[#F5F7FA]"
            >
              <span>TAVAS</span>
              <span className="text-[#FF781F]">LABS</span>
            </motion.div>

            {/* Thin progress bar */}
            <div className="mt-4 h-[2px] w-36 overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full bg-gradient-to-r from-[#FF781F] via-[#168BFF] to-[#FF781F]"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
