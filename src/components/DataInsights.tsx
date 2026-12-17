"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Activity, Zap, Clock } from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const performanceData = [
  { month: "Jan", value: 38 },
  { month: "Feb", value: 52 },
  { month: "Mar", value: 49 },
  { month: "Apr", value: 68 },
  { month: "May", value: 74 },
  { month: "Jun", value: 92 },
];

const growthData = [
  { name: "Growth", value: 46, color: "#FF781F" },
  { name: "Efficiency", value: 32, color: "#168BFF" },
  { name: "Innovation", value: 22, color: "#38BDF8" },
];

export default function DataInsights() {
  return (
    <section className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-5"
          >
            <p className="text-xs font-semibold tracking-[0.2em] text-[#168BFF] uppercase">
              Data &amp; Insights
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-[#F5F7FA] sm:text-4xl leading-tight">
              Data, made <span className="text-[#FF781F]">visible</span>
            </h2>
            <p className="text-sm sm:text-base text-[#A5B1C2] leading-relaxed">
              Turning Data into Decisions. Transform complex, siloed telemetry into clear,
              actionable intelligence with real-time predictive analytics and AI.
            </p>
            <div className="pt-2">
              <Link
                href="/capabilities"
                className="inline-flex items-center gap-2 rounded-full bg-[#FF781F] px-6 py-3 text-xs font-semibold text-white shadow-[0_0_20px_rgba(255,120,31,0.35)] hover:bg-[#ff8a3d] transition-all"
              >
                Explore Analytics
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </motion.div>

          {/* Right: Analytics Dashboard */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 glass-card rounded-2xl p-5 sm:p-6 space-y-5 shadow-2xl"
          >
            {/* Top KPI Row */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-xl border border-white/10 bg-[#071426]/80 p-4">
                <div className="flex items-center gap-2 text-xs text-[#A5B1C2]">
                  <Activity className="h-4 w-4 text-[#168BFF]" />
                  <span>Accuracy</span>
                </div>
                <p className="mt-2 text-2xl font-bold text-[#F5F7FA]">98.5%</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#071426]/80 p-4">
                <div className="flex items-center gap-2 text-xs text-[#A5B1C2]">
                  <Zap className="h-4 w-4 text-[#FF781F]" />
                  <span>Efficiency</span>
                </div>
                <p className="mt-2 text-2xl font-bold text-[#F5F7FA]">4.2x</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#071426]/80 p-4">
                <div className="flex items-center gap-2 text-xs text-[#A5B1C2]">
                  <Clock className="h-4 w-4 text-[#168BFF]" />
                  <span>Faster Insights</span>
                </div>
                <p className="mt-2 text-2xl font-bold text-[#F5F7FA]">70%</p>
              </div>
            </div>

            {/* Bottom Charts Row */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
              {/* Performance Overview */}
              <div className="md:col-span-7 rounded-xl border border-white/10 bg-[#071426]/80 p-4">
                <p className="mb-3 text-xs font-semibold text-[#F5F7FA]">Performance Overview</p>
                <div className="h-52 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={performanceData}>
                      <defs>
                        <linearGradient id="orangeArea" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#FF781F" stopOpacity={0.45} />
                          <stop offset="95%" stopColor="#FF781F" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <XAxis dataKey="month" stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
                      <YAxis stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "#0B192A",
                          borderColor: "rgba(255,255,255,0.1)",
                          borderRadius: "8px",
                          fontSize: "12px",
                          color: "#F5F7FA",
                        }}
                      />
                      <Area
                        type="monotone"
                        dataKey="value"
                        stroke="#FF781F"
                        strokeWidth={2.5}
                        fillOpacity={1}
                        fill="url(#orangeArea)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Growth Donut Chart */}
              <div className="md:col-span-5 rounded-xl border border-white/10 bg-[#071426]/80 p-4 flex flex-col justify-between">
                <p className="mb-2 text-xs font-semibold text-[#F5F7FA]">Impact by Sector</p>
                <div className="h-40 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={growthData}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        innerRadius={38}
                        outerRadius={58}
                        paddingAngle={4}
                        stroke="none"
                      >
                        {growthData.map((entry, idx) => (
                          <Cell key={idx} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "#0B192A",
                          borderColor: "rgba(255,255,255,0.1)",
                          borderRadius: "8px",
                          fontSize: "12px",
                          color: "#F5F7FA",
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="flex items-center justify-center gap-4 text-[11px] text-[#A5B1C2]">
                  {growthData.map((item) => (
                    <span key={item.name} className="flex items-center gap-1.5">
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: item.color }}
                      />
                      {item.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
