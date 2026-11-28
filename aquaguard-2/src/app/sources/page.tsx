"use client";

import { ExternalLink, ShieldCheck } from "lucide-react";
import PageHero from "@/components/PageHero";
import SourceBadge from "@/components/SourceBadge";

const primarySources = [
  {
    name: "World Health Organization (WHO)",
    role: "Drinking-water quality guidelines and global waterborne disease burden estimates (including diarrhoeal deaths).",
    url: "https://www.who.int/health-topics/water",
  },
  {
    name: "WHO/UNICEF Joint Monitoring Programme (JMP)",
    role: "Official global, regional, and country-level estimates for safely managed drinking water, sanitation, and hygiene (WASH).",
    url: "https://washdata.org/",
  },
  {
    name: "EPA/USGS Water Quality Portal (WQP)",
    role: "Publicly available physical, chemical, and biological water-quality monitoring observations from USGS, EPA, and 400+ partner agencies.",
    url: "https://www.waterqualitydata.us/",
  },
  {
    name: "UN-Water",
    role: "UN inter-agency coordination on freshwater, sanitation, and Sustainable Development Goal 6.",
    url: "https://www.unwater.org/",
  },
  {
    name: "UN Sustainable Development Goals (SDG 6)",
    role: "Global targets and indicators for Clean Water and Sanitation.",
    url: "https://sdgs.un.org/goals/goal6",
  },
];

export default function SourcesMethodologyPage() {
  return (
    <div className="flex flex-col">
      <PageHero
        badge="Data Transparency"
        title="SOURCES & METHODOLOGY"
        subtitle="AquaGuard strictly separates international estimates, measured monitoring records, and educational information."
      />

      <section className="py-14 bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Primary Sources */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-border shadow-sm">
            <div className="flex items-center gap-2.5 mb-6">
              <ShieldCheck className="h-6 w-6 text-marine" />
              <h2 className="text-2xl font-bold text-foreground">
                Primary Scientific & Government Sources
              </h2>
            </div>

            <div className="space-y-4">
              {primarySources.map((s) => (
                <div
                  key={s.name}
                  className="p-5 rounded-xl bg-sky-pale border border-sky-light flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div>
                    <h3 className="font-bold text-foreground">{s.name}</h3>
                    <p className="text-sm text-muted mt-1">{s.role}</p>
                  </div>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 inline-flex items-center gap-1.5 text-xs font-semibold text-marine hover:text-ocean"
                  >
                    Visit Source <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Data Confidence / Source Labels */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-border shadow-sm">
            <h2 className="text-2xl font-bold text-foreground mb-4">
              How Data Is Labelled on AquaGuard
            </h2>
            <p className="text-sm text-muted leading-relaxed mb-6">
              Every statistic, observation, and report on AquaGuard carries an
              explicit category label. We never fabricate laboratory results,
              invent missing country values, or compute artificial safety
              percentages.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl border border-border">
                <SourceBadge
                  type="verified"
                  label="Verified Monitoring Record"
                />
                <p className="text-xs text-muted mt-2">
                  Direct measurement retrieved from an authorized monitoring
                  database (such as the EPA/USGS Water Quality Portal), showing
                  station, date, value, unit, and organization.
                </p>
              </div>

              <div className="p-4 rounded-xl border border-border">
                <SourceBadge
                  type="international"
                  label="International Estimate"
                />
                <p className="text-xs text-muted mt-2">
                  Published national or global coverage estimate from WHO or
                  WHO/UNICEF JMP with explicit reference year.
                </p>
              </div>

              <div className="p-4 rounded-xl border border-border">
                <SourceBadge
                  type="educational"
                  label="Educational Information"
                />
                <p className="text-xs text-muted mt-2">
                  Scientific explanations, parameter definitions, and diagrams
                  grounded in WHO and environmental science literature.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
