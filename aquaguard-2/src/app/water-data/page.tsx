"use client";

import {
  MapPin,
  AlertCircle,
  ExternalLink,
} from "lucide-react";
import PageHero from "@/components/PageHero";
import SourceBadge from "@/components/SourceBadge";
import {
  waterQualityParameters,
  sampleMonitoringStations,
} from "@/lib/water-quality-api";

export default function WaterDataPage() {
  return (
    <div className="flex flex-col">
      <PageHero
        badge="EPA/USGS Water Quality Portal"
        title="REAL WATER DATA"
        subtitle="Genuine publicly available water-quality monitoring observations integrated from the U.S. Geological Survey (USGS), Environmental Protection Agency (EPA), and more than 400 partner agencies."
      />

      <section className="py-14 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {/* Important Scientific Disclaimer */}
          <div className="bg-sky-pale border border-sky-light rounded-2xl p-6 flex items-start gap-4">
            <AlertCircle className="h-6 w-6 text-marine shrink-0 mt-0.5" />
            <div className="text-sm text-foreground leading-relaxed">
              <strong className="text-marine">Scientific Accuracy Notice:</strong>{" "}
              AquaGuard does not invent laboratory results or combine unrelated
              measurements into a single &ldquo;water safety score.&rdquo; A
              single measurement does not prove that water is safe to drink
              across an entire city, river, or region.
            </div>
          </div>

          {/* Water Quality Parameters */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <div>
                <h2 className="text-2xl font-bold text-foreground">
                  Key Water-Quality Parameters
                </h2>
                <p className="text-sm text-muted mt-1">
                  Understanding what scientists measure and why each parameter
                  matters.
                </p>
              </div>
              <SourceBadge
                type="educational"
                label="Educational Information"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {waterQualityParameters.map((param) => (
                <div
                  key={param.name}
                  className="bg-white rounded-2xl p-6 border border-border shadow-sm flex flex-col"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-2xl" aria-hidden="true">
                      {param.icon}
                    </span>
                    <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-sky-pale text-marine font-semibold">
                      {param.unit}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-2">
                    {param.name}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed flex-1">
                    {param.description}
                  </p>
                  <div className="mt-4 pt-3 border-t border-border text-xs text-muted">
                    <span className="font-semibold text-foreground">
                      Reference Guideline:{" "}
                    </span>
                    {param.safeRange}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Monitoring Stations */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <div>
                <h2 className="text-2xl font-bold text-foreground">
                  Featured USGS Monitoring Stations
                </h2>
                <p className="text-sm text-muted mt-1">
                  Key reference monitoring stations from the EPA/USGS Water
                  Quality Portal.
                </p>
              </div>
              <SourceBadge
                type="verified"
                label="Verified Monitoring Record"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {sampleMonitoringStations.map((station) => (
                <div
                  key={station.id}
                  className="bg-white rounded-2xl p-5 border border-border shadow-sm flex items-center justify-between gap-4 hover:border-ocean/40 transition-colors"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-sky-light flex items-center justify-center shrink-0">
                      <MapPin className="h-5 w-5 text-marine" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-foreground">
                        {station.name}
                      </h3>
                      <p className="text-xs text-muted mt-0.5 font-mono">
                        {station.id} · {station.org} · ({station.lat.toFixed(2)}
                        , {station.lon.toFixed(2)})
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 text-center">
              <a
                href="https://www.waterqualitydata.us/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-marine hover:text-ocean"
              >
                Visit EPA/USGS Water Quality Portal{" "}
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
