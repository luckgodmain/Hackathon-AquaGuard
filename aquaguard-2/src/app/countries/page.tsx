"use client";

import { useState } from "react";
import { Search, ChevronDown, ChevronUp } from "lucide-react";
import PageHero from "@/components/PageHero";
import SourceBadge from "@/components/SourceBadge";
import { countryWaterData, searchCountries } from "@/lib/water-data";

export default function CountriesExplorerPage() {
  const [query, setQuery] = useState("");
  const [expandedIso, setExpandedIso] = useState<string | null>(null);

  const filtered = query.trim() ? searchCountries(query) : countryWaterData;

  return (
    <div className="flex flex-col">
      <PageHero
        badge="WHO/UNICEF JMP Estimates"
        title="EXPLORE COUNTRIES"
        subtitle="Inspect national safely managed drinking-water, sanitation, and hygiene coverage without reductive rankings."
      />

      <section className="py-12 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Search Bar */}
          <div className="max-w-xl mx-auto relative">
            <Search className="h-5 w-5 text-muted absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search countries (e.g. India, Kenya, Brazil, United States)..."
              className="w-full pl-12 pr-4 py-3.5 rounded-2xl border border-border bg-white shadow-sm text-sm focus:outline-none focus:ring-2 focus:ring-ocean"
            />
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((c) => {
              const isExpanded = expandedIso === c.iso3;
              return (
                <div
                  key={c.iso3}
                  className="bg-white rounded-2xl p-6 border border-border shadow-sm flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <h2 className="text-lg font-bold text-foreground">
                        {c.country}
                      </h2>
                      <span className="text-xs font-mono text-muted">
                        {c.iso3}
                      </span>
                    </div>

                    <div className="space-y-3">
                      <div>
                        <div className="flex justify-between text-xs mb-1">
                          <span className="text-muted">
                            Safely Managed Drinking Water
                          </span>
                          <span className="font-bold text-marine">
                            {c.safelyManagedDrinkingWater !== null
                              ? `${c.safelyManagedDrinkingWater}%`
                              : "Unavailable"}
                          </span>
                        </div>
                        <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                          <div
                            className="h-full bg-ocean rounded-full"
                            style={{
                              width: `${c.safelyManagedDrinkingWater ?? 0}%`,
                            }}
                          />
                        </div>
                      </div>

                      <div>
                        <div className="flex justify-between text-xs mb-1">
                          <span className="text-muted">
                            Safely Managed Sanitation
                          </span>
                          <span className="font-bold text-marine">
                            {c.safelyManagedSanitation !== null
                              ? `${c.safelyManagedSanitation}%`
                              : "Unavailable"}
                          </span>
                        </div>
                        <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                          <div
                            className="h-full bg-marine-light rounded-full"
                            style={{
                              width: `${c.safelyManagedSanitation ?? 0}%`,
                            }}
                          />
                        </div>
                      </div>
                    </div>

                    {isExpanded && (
                      <div className="mt-4 pt-4 border-t border-border space-y-2 text-xs text-muted">
                        <div>
                          <strong className="text-foreground">
                            Basic Handwashing:{" "}
                          </strong>
                          {c.basicHandwashing !== null
                            ? `${c.basicHandwashing}%`
                            : "Data unavailable for this indicator."}
                        </div>
                        <div>
                          <strong className="text-foreground">
                            Population (approx.):{" "}
                          </strong>
                          {c.population
                            ? c.population.toLocaleString()
                            : "Unavailable"}
                        </div>
                        <div>
                          <strong className="text-foreground">
                            Reference Year:{" "}
                          </strong>
                          {c.year}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="mt-5 pt-3 border-t border-border flex items-center justify-between gap-2">
                    <SourceBadge type="international" label={c.source} />
                    <button
                      onClick={() =>
                        setExpandedIso(isExpanded ? null : c.iso3)
                      }
                      className="inline-flex items-center gap-1 text-xs font-semibold text-marine hover:text-ocean"
                    >
                      {isExpanded ? (
                        <>
                          Less <ChevronUp className="h-3.5 w-3.5" />
                        </>
                      ) : (
                        <>
                          Details <ChevronDown className="h-3.5 w-3.5" />
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
