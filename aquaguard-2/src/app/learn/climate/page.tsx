"use client";

import {
  Sun,
  CloudRain,
  Droplets,
  Waves,
  Database,
  Building,
  AlertTriangle,
} from "lucide-react";
import PageHero from "@/components/PageHero";
import SourceBadge from "@/components/SourceBadge";

const climateImpacts = [
  {
    title: "Drought & Scarcity",
    icon: Sun,
    desc: "Higher temperatures and prolonged dry periods reduce river flows, shrink reservoirs, and intensify competition for limited freshwater.",
  },
  {
    title: "Flooding & Contamination",
    icon: CloudRain,
    desc: "Extreme rainfall events can overwhelm storm drains and wastewater treatment plants, flushing sewage and pollutants into drinking-water sources.",
  },
  {
    title: "Water Availability",
    icon: Droplets,
    desc: "Shifting precipitation patterns and melting glaciers alter seasonal water supply for communities and agriculture.",
  },
  {
    title: "Water Quality Degradation",
    icon: Waves,
    desc: "Warmer water holds less dissolved oxygen and can promote harmful algal blooms, while lower flows concentrate pollutants.",
  },
  {
    title: "Groundwater Stress",
    icon: Database,
    desc: "Reduced recharge combined with increased pumping during droughts accelerates aquifer depletion and coastal saltwater intrusion.",
  },
  {
    title: "Infrastructure Vulnerability",
    icon: Building,
    desc: "Floods, landslides, and extreme storms can physically damage pipes, wells, pumping stations, and treatment facilities.",
  },
  {
    title: "Water-Related Disasters",
    icon: AlertTriangle,
    desc: "Climate change makes existing water-management challenges more difficult, increasing the frequency and severity of water-related hazards.",
  },
];

export default function WaterClimatePage() {
  return (
    <div className="flex flex-col">
      <PageHero
        badge="Climate & Freshwater"
        title="WATER AND CLIMATE CHANGE"
        subtitle="Climate change affects the water cycle directly — making droughts more severe, floods more destructive, and existing water-management problems harder to solve."
      />

      <section className="py-14 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-end mb-6">
            <SourceBadge type="educational" label="UN-Water · WHO · IPCC" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {climateImpacts.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-white rounded-2xl p-6 border border-border shadow-sm"
                >
                  <div className="w-11 h-11 rounded-xl bg-sky-light flex items-center justify-center mb-4">
                    <Icon className="h-5 w-5 text-marine" />
                  </div>
                  <h2 className="text-lg font-bold text-foreground mb-2">
                    {item.title}
                  </h2>
                  <p className="text-sm text-muted leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
