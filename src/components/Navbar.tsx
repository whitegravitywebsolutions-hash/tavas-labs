"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";

const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Capabilities",
    href: "/capabilities",
    dropdown: [
      { label: "AI Powered Design", href: "/capabilities#design" },
      { label: "Simulation", href: "/capabilities#simulation" },
      { label: "Optimisation", href: "/capabilities#optimisation" },
      { label: "Sustainability", href: "/capabilities#sustainability" },
    ],
  },
  {
    label: "Industries",
    href: "/industries",
    dropdown: [
      { label: "Healthcare & Life Sciences", href: "/industries#healthcare" },
      { label: "Manufacturing", href: "/industries#manufacturing" },
      { label: "Energy & Utilities", href: "/industries#energy" },
      { label: "Smart Cities", href: "/industries#smart-cities" },
    ],
  },
  { label: "TAVAS NEXUS", href: "/tavas-nexus" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#030914]/85 backdrop-blur-xl border-b border-white/10 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#FF781F]/40 bg-[#0B192A] shadow-[0_0_15px_rgba(255,120,31,0.2)] transition-transform group-hover:scale-105">
            <span className="text-sm font-bold text-[#FF781F]">T</span>
          </div>
          <span className="text-lg font-bold tracking-tight text-[#F5F7FA]">
            TAVAS<span className="font-normal text-[#A5B1C2]">Labs</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-7">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => item.dropdown && setOpenDropdown(item.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <Link
                  href={item.href}
                  className={`relative flex items-center gap-1 py-1.5 text-sm font-medium transition-colors ${
                    isActive ? "text-[#F5F7FA]" : "text-[#A5B1C2] hover:text-[#F5F7FA]"
                  }`}
                >
                  {item.label}
                  {item.dropdown && <ChevronDown className="h-3.5 w-3.5 opacity-70" />}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute bottom-0 left-0 right-0 h-[2px] rounded-full bg-[#FF781F]"
                    />
                  )}
                </Link>

                {/* Dropdown */}
                <AnimatePresence>
                  {item.dropdown && openDropdown === item.label && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.18 }}
                      className="absolute left-0 top-full mt-2 w-56 rounded-xl border border-white/10 bg-[#0B192A]/95 p-2 backdrop-blur-xl shadow-2xl"
                    >
                      {item.dropdown.map((sub) => (
                        <Link
                          key={sub.label}
                          href={sub.href}
                          className="block rounded-lg px-3 py-2 text-xs font-medium text-[#A5B1C2] transition-colors hover:bg-white/5 hover:text-[#FF781F]"
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </nav>

        {/* Right CTA */}
        <div className="hidden lg:flex items-center">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-[#FF781F] px-5 py-2.5 text-xs font-semibold text-white shadow-[0_0_20px_rgba(255,120,31,0.35)] transition-all hover:bg-[#ff8a3d] hover:shadow-[0_0_28px_rgba(255,120,31,0.55)]"
          >
            Schedule a Discovery Call
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden rounded-lg border border-white/10 bg-[#0B192A] p-2 text-[#F5F7FA]"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-b border-white/10 bg-[#030914]/95 backdrop-blur-xl"
          >
            <div className="flex flex-col gap-2 px-4 py-4">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-3 py-2.5 text-sm font-medium ${
                    pathname === item.href
                      ? "bg-[#FF781F]/15 text-[#FF781F]"
                      : "text-[#A5B1C2] hover:bg-white/5 hover:text-[#F5F7FA]"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#FF781F] px-5 py-2.5 text-xs font-semibold text-white"
              >
                Schedule a Discovery Call
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
