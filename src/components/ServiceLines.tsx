"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { Compass, GraduationCap, Layers, ArrowRight } from "lucide-react";

const serviceCards = [
  {
    title: "TAVAS NEXUS Consulting",
    description: "Strategic advisory for your digital transformation journey.",
    icon: Compass,
    href: "/tavas-nexus",
  },
  {
    title: "AI & Digital Skills Training",
    description: "Build deep technical capability and drive organizational innovation.",
    icon: GraduationCap,
    href: "/capabilities",
  },
  {
    title: "Intelligent Platforms, Tools & Products",
    description: "Turn complex ideas into scalable, production-grade AI solutions.",
    icon: Layers,
    href: "/capabilities",
  },
];

const showcaseCards = [
  {
    num: "01",
    title: "Consulting",
    subtitle: "Strategic insights for a smarter future.",
    image: "/images/service-consulting.jpg",
    href: "/tavas-nexus",
  },
  {
    num: "02",
    title: "Training",
    subtitle: "Upskill for the next frontier.",
    image: "/images/service-training.jpg",
    href: "/capabilities",
  },
  {
    num: "03",
    title: "Tools & Data Analytics",
    subtitle: "Innovate with real-time data.",
    image: "/images/service-analytics.jpg",
    href: "/capabilities",
  },
];

export default function ServiceLines() {
  return (
    <section className="py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="text-2xl font-bold tracking-tight text-[#F5F7FA] sm:text-3xl">
            Three Service Lines — <span className="text-[#FF781F]">One Integrated Partner</span>
          </h2>
        </div>

        {/* Top 3 Service Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {serviceCards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="glass-card glass-card-hover group flex items-center justify-between gap-4 rounded-2xl p-6"
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <Icon className="h-7 w-7 text-[#FF781F] shrink-0" />
                    <h3 className="text-base font-semibold text-[#F5F7FA]">{card.title}</h3>
                  </div>
                  <p className="text-xs sm:text-sm text-[#A5B1C2] leading-relaxed">
                    {card.description}
                  </p>
                </div>
                <Link
                  href={card.href}
                  aria-label={card.title}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#071426] text-[#F5F7FA] transition-all group-hover:border-[#FF781F] group-hover:bg-[#FF781F]"
                >
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom 3 Visual Showcase Cards */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {showcaseCards.map((item, idx) => (
            <motion.div
              key={item.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.1 }}
              className="group relative h-64 overflow-hidden rounded-2xl border border-white/10"
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#030914]/85 via-[#030914]/20 to-transparent transition-opacity duration-300 group-hover:opacity-70" />
              <div className="relative z-10 flex h-full flex-col justify-between p-6">
                <span className="text-3xl font-bold text-white/30">{item.num}</span>
                <div>
                  <h4 className="text-lg font-bold text-[#F5F7FA]">{item.title}</h4>
                  <p className="mt-1 text-xs text-[#A5B1C2]">{item.subtitle}</p>
                  <Link
                    href={item.href}
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#FF781F]"
                  >
                    Explore <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
