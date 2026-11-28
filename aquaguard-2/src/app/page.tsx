"use client";

import Link from "next/link";
import {
  Droplets,
  Globe,
  Database,
  ArrowRight,
  Map,
  BookOpen,
  ShieldCheck,
  AlertTriangle,
  Activity,
  Compass,
} from "lucide-react";
import StatCard from "@/components/StatCard";
import SourceBadge from "@/components/SourceBadge";

const exploreLinks = [
  {
    href: "/water-data",
    title: "Real Water Data",
    desc: "Explore verified observations from the EPA/USGS Water Quality Portal.",
    icon: Database,
    color: "from-cyan-accent to-ocean",
  },
  {
    href: "/global-map",
    title: "Global Water Watch",
    desc: "Interactive maps of monitoring stations and global drinking-water access.",
    icon: Map,
    color: "from-ocean to-marine-light",
  },
  {
    href: "/countries",
    title: "Country Explorer",
    desc: "Compare WHO/UNICEF JMP drinking water, sanitation, and hygiene coverage.",
    icon: Globe,
    color: "from-marine-light to-marine",
  },
  {
    href: "/india",
    title: "India Water Watch",
    desc: "Regional overview, major river basins, and documented water access data.",
    icon: Compass,
    color: "from-cyan-accent to-marine",
  },
  {
    href: "/pollution",
    title: "Water Pollution",
    desc: "Understand domestic sewage, agricultural runoff, industrial & plastic waste.",
    icon: AlertTriangle,
    color: "from-amber-500 to-orange-600",
  },
  {
    href: "/learn",
    title: "Learn & Solutions",
    desc: "Scientific guides on testing, health impacts, climate change, and solutions.",
    icon: BookOpen,
    color: "from-emerald-500 to-teal-600",
  },
];

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative gradient-hero pt-32 pb-28 overflow-hidden">
        {/* Subtle World/Wave Background Pattern */}
        <div
          className="absolute inset-0 opacity-15 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 35%, rgba(6,182,212,0.4) 0%, transparent 45%), radial-gradient(circle at 80% 25%, rgba(14,165,233,0.35) 0%, transparent 40%)",
          }}
        />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-cyan-accent/15 text-cyan-light border border-cyan-accent/25">
            <Activity className="h-3.5 w-3.5" />
            Global Clean Water Intelligence Platform
          </span>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight max-w-4xl mx-auto">
            Clean Water. Real Data.{" "}
            <span className="bg-gradient-to-r from-cyan-light to-ocean bg-clip-text text-transparent">
              Real Impact.
            </span>
          </h1>

          <p className="mt-6 text-base sm:text-lg text-sky-light/80 max-w-3xl mx-auto leading-relaxed">
            AquaGuard helps people understand the global clean-water challenge
            through verified statistics, real water-quality monitoring records
            and clear scientific information.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/water-data"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-cyan-accent to-ocean text-white font-semibold shadow-lg shadow-cyan-accent/25 hover:opacity-95 transition-all duration-200"
            >
              <Database className="h-5 w-5" />
              Explore Water Data
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/water-crisis"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-white/10 text-white border border-white/20 font-semibold hover:bg-white/15 transition-all duration-200"
            >
              <Globe className="h-5 w-5 text-cyan-light" />
              Explore Global Water Crisis
            </Link>
          </div>
        </div>

        {/* Bottom Wave */}
        <div className="absolute bottom-0 left-0 right-0 pointer-events-none">
          <svg
            viewBox="0 0 1440 90"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-12 sm:h-16 preserve-3d"
            preserveAspectRatio="none"
          >
            <path
              d="M0 45C240 90 480 0 720 45C960 90 1200 0 1440 45V90H0V45Z"
              fill="#f8fafc"
            />
          </svg>
        </div>
      </section>

      {/* Four Major Statistics */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
              The Global State of Drinking Water
            </h2>
            <p className="mt-2 text-sm text-muted max-w-2xl mx-auto">
              Verified international estimates from the World Health Organization
              (WHO) and the WHO/UNICEF Joint Monitoring Programme (JMP).
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white rounded-2xl p-6 border border-border shadow-sm">
              <StatCard
                number="74%"
                description="6 billion people — approximately 74% of the world's population — used safely managed drinking-water services in 2024."
                source={{ type: "international", label: "WHO/UNICEF JMP" }}
                year="2024"
              />
            </div>

            <div className="bg-white rounded-2xl p-6 border border-border shadow-sm">
              <StatCard
                number="2.1 BILLION"
                description="2.1 billion people did not have safely managed drinking water in 2024."
                source={{ type: "international", label: "WHO/UNICEF JMP" }}
                year="2024"
              />
            </div>

            <div className="bg-white rounded-2xl p-6 border border-border shadow-sm">
              <StatCard
                number="1.7 BILLION"
                description="At least 1.7 billion people used a drinking-water source contaminated with faeces in 2022."
                source={{ type: "international", label: "WHO/UNICEF JMP" }}
                year="2022"
              />
            </div>

            <div className="bg-white rounded-2xl p-6 border border-border shadow-sm">
              <StatCard
                number="505,000"
                description="WHO estimates that microbiologically contaminated drinking water contributes to approximately 505,000 diarrhoeal deaths every year."
                source={{ type: "international", label: "WHO" }}
                year="2024"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Core Platform Pillars */}
      <section className="py-16 bg-sky-pale/60 border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-semibold uppercase tracking-wider text-ocean">
              Built on Scientific Transparency
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-foreground">
              Real Monitoring & Global Access
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-7 border border-border shadow-sm hover:shadow-md transition-shadow duration-200">
              <div className="w-12 h-12 rounded-xl bg-sky-light flex items-center justify-center mb-5">
                <Database className="h-6 w-6 text-marine" />
              </div>
              <div className="mb-3">
                <SourceBadge type="verified" label="Verified Monitoring Record" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">
                Real Water-Quality Data
              </h3>
              <p className="text-sm text-muted leading-relaxed mb-5">
                Query genuine observations from the EPA/USGS Water Quality
                Portal, integrating data from USGS, EPA, and over 400 agencies.
                No fabricated measurements.
              </p>
              <Link
                href="/water-data"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-marine hover:text-ocean transition-colors"
              >
                Open Water Data <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="bg-white rounded-2xl p-7 border border-border shadow-sm hover:shadow-md transition-shadow duration-200">
              <div className="w-12 h-12 rounded-xl bg-sky-light flex items-center justify-center mb-5">
                <Globe className="h-6 w-6 text-marine" />
              </div>
              <div className="mb-3">
                <SourceBadge type="international" label="WHO/UNICEF JMP" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">
                Global & Regional Maps
              </h3>
              <p className="text-sm text-muted leading-relaxed mb-5">
                Inspect country-level safely managed drinking-water coverage,
                station locations, and India&apos;s major river basins on
                interactive Leaflet maps.
              </p>
              <Link
                href="/global-map"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-marine hover:text-ocean transition-colors"
              >
                Explore Global Map <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Explore All Modules */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
                Explore AquaGuard
              </h2>
              <p className="mt-1 text-sm text-muted">
                Navigate verified datasets, interactive maps, and scientific
                education.
              </p>
            </div>
            <Link
              href="/sources"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-marine hover:text-ocean transition-colors"
            >
              <ShieldCheck className="h-4 w-4" />
              Sources & Methodology
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {exploreLinks.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group bg-white rounded-2xl p-6 border border-border hover:border-ocean/40 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col"
                >
                  <div
                    className={`w-11 h-11 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-4`}
                  >
                    <Icon className="h-5 w-5 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground group-hover:text-marine transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-muted leading-relaxed flex-1">
                    {item.desc}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-ocean">
                    Explore <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final Homepage Message */}
      <section className="gradient-hero py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <Droplets className="h-10 w-10 text-cyan-light mx-auto mb-6" />
          <blockquote className="text-xl sm:text-2xl lg:text-3xl font-bold text-white leading-snug">
            &ldquo;Clean water is not only about having water. It is about
            having water that is accessible, available when needed, and safe
            from contamination.&rdquo;
          </blockquote>
          <p className="mt-6 text-base sm:text-lg text-cyan-light font-medium">
            Explore the data. Understand the problem. Support better decisions.
          </p>
        </div>
      </section>
    </div>
  );
}
