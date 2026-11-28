"use client";

import {
  HeartPulse,
  Utensils,
  GraduationCap,
  Briefcase,
  ShieldAlert,
  Droplets,
} from "lucide-react";
import PageHero from "@/components/PageHero";
import SourceBadge from "@/components/SourceBadge";

const supports = [
  { label: "Safe Drinking & Hydration", icon: Droplets },
  { label: "Cooking & Food Preparation", icon: Utensils },
  { label: "Personal Hygiene & Handwashing", icon: HeartPulse },
  { label: "Education & School Attendance", icon: GraduationCap },
  { label: "Economic Productivity", icon: Briefcase },
];

const diseases = [
  {
    name: "Diarrhoeal Diseases",
    summary:
      "WHO estimates that microbiologically contaminated drinking water contributes to approximately 505,000 diarrhoeal deaths every year, disproportionately affecting young children.",
  },
  {
    name: "Cholera",
    summary:
      "An acute diarrhoeal infection caused by ingesting food or water contaminated with the bacterium Vibrio cholerae.",
  },
  {
    name: "Dysentery",
    summary:
      "An intestinal infection (often bacterial or parasitic) spread through contaminated water and poor sanitation, causing severe diarrhoea.",
  },
  {
    name: "Typhoid Fever",
    summary:
      "A bacterial infection caused by Salmonella Typhi, transmitted through contaminated drinking water or food.",
  },
  {
    name: "Polio",
    summary:
      "Poliovirus spreads primarily through the faecal-oral route, often linked to unsafe water and inadequate sanitation.",
  },
];

export default function WaterHealthPage() {
  return (
    <div className="flex flex-col">
      <PageHero
        badge="Public Health · WHO"
        title="WHY CLEAN WATER MATTERS"
        subtitle="Safe drinking water, sanitation, and hygiene are foundational to human health, dignity, and sustainable development."
      />

      <section className="py-14 bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* What Safe Water Supports */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
              <h2 className="text-2xl font-bold text-foreground">
                What Safe Water Supports
              </h2>
              <SourceBadge type="international" label="WHO · Public Health" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {supports.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="bg-white rounded-2xl p-5 border border-border shadow-sm flex flex-col items-center text-center"
                  >
                    <div className="w-11 h-11 rounded-xl bg-sky-light flex items-center justify-center mb-3">
                      <Icon className="h-5 w-5 text-marine" />
                    </div>
                    <span className="text-sm font-semibold text-foreground">
                      {item.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Waterborne Diseases */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-border shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <div className="flex items-center gap-2.5">
                <ShieldAlert className="h-6 w-6 text-marine" />
                <h2 className="text-2xl font-bold text-foreground">
                  Diseases Linked to Contaminated Water
                </h2>
              </div>
              <SourceBadge type="international" label="Source: WHO" />
            </div>

            <p className="text-sm text-muted leading-relaxed mb-6">
              According to the World Health Organization (WHO), contaminated
              water and poor sanitation are linked to the transmission of
              diseases such as cholera, diarrhoea, dysentery, hepatitis A,
              typhoid, and polio.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {diseases.map((d) => (
                <div
                  key={d.name}
                  className="p-5 rounded-xl bg-sky-pale border border-sky-light"
                >
                  <h3 className="text-base font-bold text-marine mb-1.5">
                    {d.name}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed">
                    {d.summary}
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
