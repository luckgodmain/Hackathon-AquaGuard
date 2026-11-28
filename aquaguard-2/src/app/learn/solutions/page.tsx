"use client";

import {
  ShieldCheck,
  Droplets,
  Factory,
  Activity,
  Sprout,
  Wrench,
  Gauge,
  Trees,
} from "lucide-react";
import PageHero from "@/components/PageHero";
import SourceBadge from "@/components/SourceBadge";

const solutions = [
  {
    title: "Protect Water Sources",
    icon: ShieldCheck,
    desc: "Establish buffer zones around rivers, lakes, and aquifers, prevent illegal dumping, and regulate land use near drinking-water intakes.",
  },
  {
    title: "Improve Sanitation",
    icon: Droplets,
    desc: "Expand safely managed toilets and containment systems so human waste does not contaminate groundwater or surface water supplies.",
  },
  {
    title: "Treat Wastewater",
    icon: Factory,
    desc: "Invest in municipal and decentralized wastewater treatment plants to remove pathogens, excess nutrients, and toxic chemicals before discharge.",
  },
  {
    title: "Monitor Water Quality",
    icon: Activity,
    desc: "Maintain regular laboratory testing and open public monitoring databases so communities and agencies can detect problems early.",
  },
  {
    title: "Reduce Industrial & Agricultural Pollution",
    icon: Sprout,
    desc: "Enforce industrial discharge standards and promote precision fertilizer management, cover crops, and riparian buffers in agriculture.",
  },
  {
    title: "Improve Infrastructure",
    icon: Wrench,
    desc: "Repair leaking distribution pipes, modernize treatment facilities, and expand piped connections to underserved rural and peri-urban areas.",
  },
  {
    title: "Reduce Unnecessary Water Use",
    icon: Gauge,
    desc: "Adopt efficient irrigation, fix household and municipal leaks, and reuse treated greywater where appropriate to ease pressure on freshwater.",
  },
  {
    title: "Protect Wetlands & Natural Ecosystems",
    icon: Trees,
    desc: "Conserve wetlands, mangroves, and forested watersheds that naturally filter pollutants, recharge groundwater, and buffer against floods.",
  },
];

const treatmentSteps = [
  {
    step: "1. Coagulation & Flocculation",
    desc: "Particles clump together into larger flocs.",
  },
  {
    step: "2. Sedimentation",
    desc: "Heavy flocs settle to the bottom of basins.",
  },
  {
    step: "3. Filtration",
    desc: "Water passes through sand, gravel, or membranes.",
  },
  {
    step: "4. Disinfection",
    desc: "Chlorine, UV, or ozone inactivates pathogens.",
  },
];

const wastewaterSteps = [
  {
    step: "1. Screening & Grit Removal",
    desc: "Removes large debris, plastics, and sand.",
  },
  {
    step: "2. Primary Settling",
    desc: "Separates suspended solids as primary sludge.",
  },
  {
    step: "3. Biological Treatment",
    desc: "Microorganisms break down dissolved organic matter.",
  },
  {
    step: "4. Disinfection / Reuse",
    desc: "Final pathogen reduction before safe discharge.",
  },
];

export default function SolutionsPage() {
  return (
    <div className="flex flex-col">
      <PageHero
        badge="Action & Engineering"
        title="HOW CAN WE IMPROVE CLEAN WATER ACCESS?"
        subtitle="Achieving safe water for all requires coordinated investments in source protection, sanitation, treatment, monitoring, and ecosystem restoration."
      />

      <section className="py-14 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {solutions.map((s) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.title}
                  className="bg-white rounded-2xl p-6 border border-border shadow-sm flex flex-col"
                >
                  <div className="w-11 h-11 rounded-xl bg-sky-light flex items-center justify-center mb-4">
                    <Icon className="h-5 w-5 text-marine" />
                  </div>
                  <h2 className="text-lg font-bold text-foreground mb-2">
                    {s.title}
                  </h2>
                  <p className="text-sm text-muted leading-relaxed flex-1">
                    {s.desc}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Educational Diagrams: Water Treatment & Wastewater Treatment */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl p-6 border border-border shadow-sm">
              <div className="flex items-center justify-between gap-2 mb-5">
                <h2 className="text-xl font-bold text-foreground">
                  Drinking Water Treatment
                </h2>
                <SourceBadge type="educational" label="Educational Diagram" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {treatmentSteps.map((t) => (
                  <div
                    key={t.step}
                    className="p-4 rounded-xl bg-sky-pale border border-sky-light"
                  >
                    <div className="text-sm font-bold text-marine">
                      {t.step}
                    </div>
                    <p className="text-xs text-muted mt-1">{t.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-border shadow-sm">
              <div className="flex items-center justify-between gap-2 mb-5">
                <h2 className="text-xl font-bold text-foreground">
                  Wastewater Treatment
                </h2>
                <SourceBadge type="educational" label="Educational Diagram" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {wastewaterSteps.map((w) => (
                  <div
                    key={w.step}
                    className="p-4 rounded-xl bg-sky-pale border border-sky-light"
                  >
                    <div className="text-sm font-bold text-marine">
                      {w.step}
                    </div>
                    <p className="text-xs text-muted mt-1">{w.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
