"use client";

import {
  FlaskConical,
  ArrowRight,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import PageHero from "@/components/PageHero";
import SourceBadge from "@/components/SourceBadge";

const testingFlow = [
  { step: "Water Source", detail: "River, lake, well, or distribution tap" },
  { step: "Sample Collection", detail: "Sterile containers & chain of custody" },
  { step: "Laboratory", detail: "Preservation, cooling & transport" },
  { step: "Analysis", detail: "Physical, chemical & biological tests" },
  { step: "Result", detail: "Quality-controlled instrument readout" },
  { step: "Interpretation", detail: "Comparison against health standards" },
];

const testingComponents = [
  "Sample collection using sterile, parameter-specific containers",
  "Sample preservation and temperature-controlled transport",
  "Physical measurements (temperature, turbidity, conductivity)",
  "Chemical measurements (pH, nitrate, dissolved oxygen, heavy metals)",
  "Biological / microbiological measurements (E. coli, coliform indicators)",
  "Laboratory quality control (blanks, duplicates, calibration standards)",
  "Verified reporting with units, detection limits, and metadata",
];

const parameterSummary = [
  { name: "pH", desc: "Acidity/alkalinity balance affecting pipe corrosion and disinfection." },
  { name: "Turbidity", desc: "Suspended particles that can shield pathogens from disinfection." },
  { name: "Nitrate", desc: "Nutrient indicator often linked to fertilizers or wastewater." },
  { name: "Metals", desc: "Trace elements such as lead, arsenic, or mercury requiring lab spectrometry." },
  { name: "Microbiological Indicators", desc: "Bacteria like E. coli indicating potential faecal contamination." },
  { name: "Dissolved Oxygen", desc: "Oxygen available for aquatic organisms." },
  { name: "Temperature", desc: "Physical condition influencing chemical rates and biology." },
];

export default function WaterTestingPage() {
  return (
    <div className="flex flex-col">
      <PageHero
        badge="Laboratory Science"
        title="HOW WATER IS TESTED"
        subtitle="Professional water-quality testing requires standardized sampling, preservation, calibrated laboratory analysis, and strict quality control."
      />

      <section className="py-14 bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Critical Disclaimer */}
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 flex items-start gap-4">
            <AlertCircle className="h-6 w-6 text-amber-700 shrink-0 mt-0.5" />
            <p className="text-sm text-amber-950 leading-relaxed">
              <strong>Important Notice:</strong> AquaGuard does not claim to
              perform a laboratory test unless a genuine connected laboratory or
              sensor system exists. The website only displays genuine external
              measurements.
            </p>
          </div>

          {/* Educational Diagram: Laboratory Testing Flow */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-border shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <div className="flex items-center gap-2.5">
                <FlaskConical className="h-6 w-6 text-marine" />
                <h2 className="text-xl sm:text-2xl font-bold text-foreground">
                  Laboratory Testing Workflow
                </h2>
              </div>
              <SourceBadge type="educational" label="Educational Diagram" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
              {testingFlow.map((item, idx) => (
                <div key={item.step} className="flex items-center gap-2">
                  <div className="flex-1 rounded-xl bg-sky-pale border border-sky-light p-4 h-full">
                    <div className="text-xs font-bold text-marine">
                      {item.step}
                    </div>
                    <p className="text-xs text-muted mt-1">{item.detail}</p>
                  </div>
                  {idx < testingFlow.length - 1 && (
                    <ArrowRight className="h-4 w-4 text-ocean hidden lg:block shrink-0" />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Core Stages */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-border shadow-sm">
            <h2 className="text-xl font-bold text-foreground mb-4">
              What Professional Testing Involves
            </h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {testingComponents.map((c) => (
                <li
                  key={c}
                  className="flex items-start gap-2.5 text-sm text-muted"
                >
                  <CheckCircle2 className="h-4 w-4 text-ocean shrink-0 mt-0.5" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Key Parameters */}
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-5">
              Commonly Tested Parameters
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {parameterSummary.map((p) => (
                <div
                  key={p.name}
                  className="bg-white rounded-xl p-5 border border-border shadow-sm"
                >
                  <h3 className="font-bold text-marine">{p.name}</h3>
                  <p className="text-sm text-muted mt-1">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
