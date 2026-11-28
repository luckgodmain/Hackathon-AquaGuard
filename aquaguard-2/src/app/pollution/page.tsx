"use client";

import Image from "next/image";
import {
  Home,
  Sprout,
  Factory,
  Package,
  Building2,
  ArrowRight,
  GitBranch,
} from "lucide-react";
import PageHero from "@/components/PageHero";
import SourceBadge from "@/components/SourceBadge";

const pollutionSources = [
  {
    title: "Domestic Sewage",
    icon: Home,
    description:
      "Untreated or inadequately treated sewage can introduce dangerous pathogens (bacteria, viruses, and parasites), excess nutrients (nitrogen and phosphorus), and household chemicals into rivers, lakes, and groundwater.",
    impact: "Microbiological contamination & oxygen depletion",
    image:
      "https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?auto=format&fit=crop&w=800&q=75",
    credit: "Unsplash (Illustrative environmental photo)",
  },
  {
    title: "Agricultural Runoff",
    icon: Sprout,
    description:
      "Rain and irrigation can carry synthetic fertilizers, livestock manure, and pesticides from farmland into nearby waterways. Excess nutrients trigger eutrophication — rapid algal blooms that deplete dissolved oxygen.",
    impact: "Elevated nitrates, algal blooms & aquatic dead zones",
    image:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=75",
    credit: "Unsplash (Illustrative agricultural landscape)",
  },
  {
    title: "Industrial Pollution",
    icon: Factory,
    description:
      "Industrial processes can release synthetic chemicals, heavy metals (such as lead, mercury, and cadmium), solvents, and thermal discharge into water bodies when wastewater treatment and containment controls are inadequate.",
    impact: "Persistent toxic chemicals & heavy metal accumulation",
    image:
      "https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&w=800&q=75",
    credit: "Unsplash (Illustrative industrial facility)",
  },
  {
    title: "Plastic Pollution",
    icon: Package,
    description:
      "Plastic waste can enter rivers, lakes, and oceans through littering, inadequate waste collection, and stormwater runoff. Over time, plastics fragment into microplastics that persist in aquatic environments.",
    impact: "Physical entanglement & long-term microplastic persistence",
    image:
      "https://images.unsplash.com/photo-1621451537084-482c73073a0f?auto=format&fit=crop&w=800&q=75",
    credit: "Unsplash (Illustrative plastic waste photo)",
  },
  {
    title: "Urban Runoff",
    icon: Building2,
    description:
      "Rain flowing over impervious surfaces like roads, rooftops, and parking lots picks up motor oil, brake-dust metals, road salts, sediment, and debris, carrying them directly into storm drains and local streams.",
    impact: "Sedimentation, hydrocarbons & sudden pollutant spikes",
    image:
      "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=800&q=75",
    credit: "Unsplash (Illustrative urban environment)",
  },
];

const pathwaySteps = [
  {
    step: "1. Pollutant Sources",
    detail: "Sewage, farms, factories, urban streets, plastic waste",
  },
  {
    step: "2. Transport Pathways",
    detail: "Rainwater runoff, storm drains, leaching into groundwater, rivers",
  },
  {
    step: "3. Receiving Waters",
    detail: "Aquifers, lakes, rivers, estuaries, and coastal oceans",
  },
  {
    step: "4. Water Quality Impact",
    detail: "Pathogens, low dissolved oxygen, turbidity, chemical toxicity",
  },
  {
    step: "5. Human & Ecosystem Risk",
    detail: "Waterborne disease, unsafe drinking sources, habitat loss",
  },
];

export default function PollutionPage() {
  return (
    <div className="flex flex-col">
      <PageHero
        badge="Water Pollution"
        title="How Water Becomes Polluted"
        subtitle="Understanding the primary human and environmental pathways through which pathogens, nutrients, chemicals, and plastics enter freshwater and marine ecosystems."
      />

      <section className="py-14 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {pollutionSources.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="bg-white rounded-2xl border border-border overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200 flex flex-col"
                >
                  <div className="relative h-44 w-full bg-navy-light">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div className="w-9 h-9 rounded-lg bg-sky-light flex items-center justify-center">
                        <Icon className="h-5 w-5 text-marine" />
                      </div>
                    </div>
                    <h2 className="text-xl font-bold text-foreground mb-2">
                      {item.title}
                    </h2>
                    <p className="text-sm text-muted leading-relaxed flex-1">
                      {item.description}
                    </p>
                    <div className="mt-4 pt-3 border-t border-border text-xs">
                      <span className="font-semibold text-marine">
                        Key Impact:{" "}
                      </span>
                      <span className="text-muted">{item.impact}</span>
                      <p className="mt-1 text-[0.7rem] text-muted/70">
                        Photo: {item.credit} — illustrative only, not proof of
                        a specific measurement.
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Educational Diagram: Water Contamination Pathways */}
          <div className="mt-14 bg-white rounded-2xl p-6 sm:p-8 border border-border shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <div className="flex items-center gap-2.5">
                <GitBranch className="h-6 w-6 text-marine" />
                <h2 className="text-xl sm:text-2xl font-bold text-foreground">
                  Water Contamination Pathways
                </h2>
              </div>
              <SourceBadge type="educational" label="Educational Diagram" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              {pathwaySteps.map((p, idx) => (
                <div key={p.step} className="relative flex items-stretch">
                  <div className="w-full rounded-xl bg-sky-pale border border-sky-light p-4 flex flex-col justify-between">
                    <div className="text-sm font-bold text-marine mb-1.5">
                      {p.step}
                    </div>
                    <p className="text-xs text-muted leading-relaxed">
                      {p.detail}
                    </p>
                  </div>
                  {idx < pathwaySteps.length - 1 && (
                    <div className="hidden md:flex items-center justify-center px-1 text-ocean">
                      <ArrowRight className="h-4 w-4 shrink-0" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
