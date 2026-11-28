"use client";

import Link from "next/link";
import {
  Droplets,
  Building2,
  AlertTriangle,
  ShieldAlert,
  Hand,
  CloudRain,
  ArrowRight,
} from "lucide-react";
import PageHero from "@/components/PageHero";
import SourceBadge from "@/components/SourceBadge";

const crisisSections = [
  {
    id: "access",
    title: "Access to Safely Managed Drinking Water",
    stat: "74%",
    statLabel: "Global population with safely managed drinking water (2024)",
    icon: Droplets,
    description:
      "In 2024, 74% of the world's population (6 billion people) used safely managed drinking water, meaning water from an improved source that is accessible on premises, available when needed and free from contamination. Yet 2.1 billion people still lacked safely managed drinking-water services.",
    source: "WHO/UNICEF Joint Monitoring Programme (JMP), 2024",
  },
  {
    id: "rural-urban",
    title: "Rural vs Urban Disparities",
    stat: "Rural Gap",
    statLabel: "Lower coverage in rural communities",
    icon: Building2,
    description:
      "WHO/UNICEF data shows major differences between rural and urban access. Rural populations generally have lower safely managed drinking-water coverage than urban populations, often relying on distant, unimproved, or unmonitored water sources.",
    source: "WHO/UNICEF Joint Monitoring Programme (JMP), 2024",
  },
  {
    id: "contamination",
    title: "Microbiological Contamination",
    stat: "1.7 Billion",
    statLabel: "Used a drinking-water source contaminated with faeces (2022)",
    icon: AlertTriangle,
    description:
      "Faecal contamination can introduce dangerous pathogens — including bacteria, viruses, and parasites — into drinking water. At least 1.7 billion people used a drinking-water source contaminated with faeces in 2022, contributing to an estimated 505,000 diarrhoeal deaths each year.",
    source: "WHO & WHO/UNICEF JMP, 2022–2024",
  },
  {
    id: "sanitation",
    title: "Inadequate Sanitation",
    stat: "3.4 Billion",
    statLabel: "Lacked safely managed sanitation services (2024)",
    icon: ShieldAlert,
    description:
      "In 2024, approximately 3.4 billion people lacked safely managed sanitation services. Sanitation and clean drinking water are directly connected: when human waste is not safely contained, treated, or disposed of, it can contaminate groundwater, rivers, and community drinking-water supplies.",
    source: "WHO/UNICEF Joint Monitoring Programme (JMP), 2024",
  },
  {
    id: "hygiene",
    title: "Hygiene & Handwashing",
    stat: "1.7 Billion",
    statLabel: "Lacked basic handwashing facilities at home (2024)",
    icon: Hand,
    description:
      "Approximately 1.7 billion people lacked basic handwashing facilities with soap and water at home in 2024. Water, sanitation, and hygiene (WASH) are deeply interconnected: clean water is needed for handwashing, and proper hygiene prevents the spread of water-related and infectious diseases.",
    source: "WHO/UNICEF Joint Monitoring Programme (JMP), 2024",
  },
  {
    id: "water-stress",
    title: "Water Stress, Drought & Flooding",
    stat: "Climate Risk",
    statLabel: "Increasing pressure on freshwater systems",
    icon: CloudRain,
    description:
      "The global water crisis is not simply about running out of water. It involves unsafe water, inadequate sanitation, contamination, water stress, aging infrastructure, drought, flooding, and unequal access — all of which are amplified by climate variability and population growth.",
    source: "UN-Water & WHO",
  },
];

export default function WaterCrisisPage() {
  return (
    <div className="flex flex-col">
      <PageHero
        badge="Global Challenge"
        title="The Global Water Crisis"
        subtitle="The global water crisis is not simply about running out of water. It involves unsafe water, inadequate sanitation, contamination, water stress, infrastructure problems, drought, flooding and unequal access."
      />

      <section className="py-14 bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          {crisisSections.map((sec) => {
            const Icon = sec.icon;
            return (
              <article
                key={sec.id}
                className="bg-white rounded-2xl p-6 sm:p-8 border border-border shadow-sm hover:shadow-md transition-shadow duration-200"
              >
                <div className="flex flex-col md:flex-row md:items-start gap-6">
                  <div className="flex items-center gap-4 md:w-64 shrink-0">
                    <div className="w-12 h-12 rounded-xl bg-sky-light flex items-center justify-center shrink-0">
                      <Icon className="h-6 w-6 text-marine" />
                    </div>
                    <div>
                      <div className="text-2xl font-extrabold text-marine">
                        {sec.stat}
                      </div>
                      <div className="text-xs text-muted">{sec.statLabel}</div>
                    </div>
                  </div>

                  <div className="flex-1">
                    <div className="mb-2">
                      <SourceBadge
                        type="international"
                        label="International Estimate"
                      />
                    </div>
                    <h2 className="text-xl font-bold text-foreground mb-2">
                      {sec.title}
                    </h2>
                    <p className="text-sm sm:text-base text-muted leading-relaxed">
                      {sec.description}
                    </p>
                    <p className="mt-3 text-xs font-medium text-muted/80">
                      Source: {sec.source}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 flex flex-wrap justify-center gap-4">
          <Link
            href="/countries"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-marine text-white font-semibold text-sm hover:bg-marine-light transition-colors"
          >
            Explore Country Coverage <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/learn/solutions"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white border border-border text-foreground font-semibold text-sm hover:bg-sky-pale transition-colors"
          >
            Explore Solutions <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
