"use client";

import Link from "next/link";
import {
  HeartPulse,
  CloudRain,
  FlaskConical,
  Lightbulb,
  ArrowRight,
  RefreshCw,
} from "lucide-react";
import PageHero from "@/components/PageHero";
import SourceBadge from "@/components/SourceBadge";

const modules = [
  {
    href: "/learn/health",
    title: "Why Clean Water Matters",
    desc: "How safe drinking water supports public health, education, and economic productivity, and how contaminated water transmits diseases.",
    icon: HeartPulse,
    color: "from-rose-500 to-red-600",
  },
  {
    href: "/learn/climate",
    title: "Water & Climate Change",
    desc: "How droughts, floods, shifting rainfall, and groundwater stress impact water availability, quality, and infrastructure.",
    icon: CloudRain,
    color: "from-sky-500 to-blue-600",
  },
  {
    href: "/learn/testing",
    title: "How Water Is Tested",
    desc: "The scientific workflow from sample collection and preservation to laboratory analysis, quality control, and interpretation.",
    icon: FlaskConical,
    color: "from-cyan-500 to-teal-600",
  },
  {
    href: "/learn/solutions",
    title: "Improving Clean Water Access",
    desc: "Eight evidence-based strategies to protect water sources, treat wastewater, strengthen infrastructure, and safeguard ecosystems.",
    icon: Lightbulb,
    color: "from-emerald-500 to-green-600",
  },
];

const waterCycleSteps = [
  {
    stage: "1. Evaporation & Transpiration",
    detail: "Solar energy heats oceans, rivers, and soil, turning water into vapor.",
  },
  {
    stage: "2. Condensation",
    detail: "Water vapor rises, cools in the atmosphere, and forms clouds.",
  },
  {
    stage: "3. Precipitation",
    detail: "Water returns to Earth as rain, snow, sleet, or hail.",
  },
  {
    stage: "4. Runoff & Infiltration",
    detail: "Water flows into rivers/lakes or percolates into underground aquifers.",
  },
];

export default function LearnHubPage() {
  return (
    <div className="flex flex-col">
      <PageHero
        badge="Scientific Education"
        title="Learn About Clean Water"
        subtitle="Clear, scientifically grounded guides on water and health, climate impacts, laboratory testing, and sustainable solutions."
      />

      <section className="py-14 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {modules.map((m) => {
              const Icon = m.icon;
              return (
                <Link
                  key={m.href}
                  href={m.href}
                  className="group bg-white rounded-2xl p-7 border border-border hover:border-ocean/40 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className={`w-12 h-12 rounded-xl bg-gradient-to-br ${m.color} flex items-center justify-center`}
                    >
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                  </div>
                  <h2 className="text-xl font-bold text-foreground group-hover:text-marine transition-colors">
                    {m.title}
                  </h2>
                  <p className="mt-2 text-sm text-muted leading-relaxed flex-1">
                    {m.desc}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-marine">
                    Read Guide <ArrowRight className="h-4 w-4" />
                  </span>
                </Link>
              );
            })}
          </div>

          {/* Educational Diagram: The Water Cycle */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-border shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <div className="flex items-center gap-2.5">
                <RefreshCw className="h-6 w-6 text-marine" />
                <h2 className="text-xl sm:text-2xl font-bold text-foreground">
                  The Natural Water Cycle
                </h2>
              </div>
              <SourceBadge type="educational" label="Educational Diagram" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {waterCycleSteps.map((s) => (
                <div
                  key={s.stage}
                  className="rounded-xl bg-sky-pale border border-sky-light p-5"
                >
                  <div className="text-sm font-bold text-marine mb-1.5">
                    {s.stage}
                  </div>
                  <p className="text-xs text-muted leading-relaxed">
                    {s.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
