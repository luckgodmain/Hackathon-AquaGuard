"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Search, Globe, FlaskConical, BookOpen, MapPin } from "lucide-react";
import PageHero from "@/components/PageHero";
import { searchCountries } from "@/lib/water-data";
import {
  waterQualityParameters,
  sampleMonitoringStations,
} from "@/lib/water-quality-api";

const topics = [
  {
    title: "Global Water Crisis",
    href: "/water-crisis",
    keywords: "crisis access sanitation hygiene rural urban contamination",
  },
  {
    title: "How Water Becomes Polluted",
    href: "/pollution",
    keywords: "pollution sewage agricultural industrial plastic urban runoff",
  },
  {
    title: "Why Clean Water Matters (Health)",
    href: "/learn/health",
    keywords: "health cholera typhoid dysentery polio diarrhoea who",
  },
  {
    title: "Water and Climate Change",
    href: "/learn/climate",
    keywords: "climate drought flooding groundwater disasters",
  },
  {
    title: "How Water Is Tested",
    href: "/learn/testing",
    keywords: "testing laboratory sample analysis quality control",
  },
  {
    title: "Solutions for Clean Water Access",
    href: "/learn/solutions",
    keywords: "solutions wastewater wetlands infrastructure conservation",
  },
  {
    title: "India Water Watch",
    href: "/india",
    keywords: "india ganges yamuna brahmaputra godavari rivers",
  },
  {
    title: "Sources & Methodology",
    href: "/sources",
    keywords: "sources who jmp usgs epa un-water sdg",
  },
];

export default function SearchPage() {
  const [input, setInput] = useState("");
  const [debounced, setDebounced] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(input.trim()), 250);
    return () => clearTimeout(timer);
  }, [input]);

  const q = debounced.toLowerCase();
  const matchedCountries = q ? searchCountries(q).slice(0, 12) : [];
  const matchedParams = q
    ? waterQualityParameters.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      )
    : [];
  const matchedStations = q
    ? sampleMonitoringStations.filter(
        (s) =>
          s.name.toLowerCase().includes(q) || s.id.toLowerCase().includes(q)
      )
    : [];
  const matchedTopics = q
    ? topics.filter(
        (t) =>
          t.title.toLowerCase().includes(q) ||
          t.keywords.toLowerCase().includes(q)
      )
    : [];

  return (
    <div className="flex flex-col">
      <PageHero
        badge="Global Search"
        title="Search AquaGuard"
        subtitle="Search countries, water-quality parameters, USGS monitoring stations, rivers, and scientific topics."
      />

      <section className="py-12 bg-background">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="relative">
            <Search className="h-5 w-5 text-muted absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              autoFocus
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Try 'India', 'pH', 'Potomac', 'Nitrate', 'Cholera', or 'Plastic'..."
              className="w-full pl-12 pr-4 py-4 rounded-2xl border border-border bg-white shadow-sm text-base focus:outline-none focus:ring-2 focus:ring-ocean"
            />
          </div>

          {!q ? (
            <div className="text-center text-sm text-muted py-8">
              Type a keyword above to search across countries, parameters,
              monitoring stations, and educational topics.
            </div>
          ) : (
            <div className="space-y-8">
              {matchedCountries.length > 0 && (
                <div>
                  <h2 className="text-sm font-bold uppercase tracking-wider text-muted mb-3 flex items-center gap-2">
                    <Globe className="h-4 w-4 text-marine" /> Countries (
                    {matchedCountries.length})
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {matchedCountries.map((c) => (
                      <Link
                        key={c.iso3}
                        href="/countries"
                        className="bg-white p-4 rounded-xl border border-border hover:border-ocean/40 transition-colors"
                      >
                        <div className="font-bold text-foreground">
                          {c.country}
                        </div>
                        <div className="text-xs text-muted mt-1">
                          Drinking water:{" "}
                          {c.safelyManagedDrinkingWater !== null
                            ? `${c.safelyManagedDrinkingWater}%`
                            : "Unavailable"}{" "}
                          · {c.source}
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {matchedParams.length > 0 && (
                <div>
                  <h2 className="text-sm font-bold uppercase tracking-wider text-muted mb-3 flex items-center gap-2">
                    <FlaskConical className="h-4 w-4 text-marine" /> Water-Quality
                    Parameters ({matchedParams.length})
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {matchedParams.map((p) => (
                      <Link
                        key={p.name}
                        href="/water-data"
                        className="bg-white p-4 rounded-xl border border-border hover:border-ocean/40 transition-colors"
                      >
                        <div className="font-bold text-foreground">
                          {p.icon} {p.name}
                        </div>
                        <p className="text-xs text-muted mt-1 line-clamp-2">
                          {p.description}
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {matchedStations.length > 0 && (
                <div>
                  <h2 className="text-sm font-bold uppercase tracking-wider text-muted mb-3 flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-marine" /> Monitoring
                    Stations ({matchedStations.length})
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {matchedStations.map((s) => (
                      <Link
                        key={s.id}
                        href="/water-data"
                        className="bg-white p-4 rounded-xl border border-border hover:border-ocean/40 transition-colors"
                      >
                        <div className="font-bold text-foreground">
                          {s.name}
                        </div>
                        <div className="text-xs font-mono text-muted mt-1">
                          {s.id} · {s.org}
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {matchedTopics.length > 0 && (
                <div>
                  <h2 className="text-sm font-bold uppercase tracking-wider text-muted mb-3 flex items-center gap-2">
                    <BookOpen className="h-4 w-4 text-marine" /> Topics & Pages
                    ({matchedTopics.length})
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {matchedTopics.map((t) => (
                      <Link
                        key={t.href}
                        href={t.href}
                        className="bg-white p-4 rounded-xl border border-border hover:border-ocean/40 transition-colors font-semibold text-marine"
                      >
                        {t.title} →
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {matchedCountries.length === 0 &&
                matchedParams.length === 0 &&
                matchedStations.length === 0 &&
                matchedTopics.length === 0 && (
                  <div className="bg-white rounded-2xl p-8 border border-border text-center text-sm text-muted">
                    No matching results found for &ldquo;{debounced}&rdquo;.
                  </div>
                )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
