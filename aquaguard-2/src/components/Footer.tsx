import Link from "next/link";
import { Droplets } from "lucide-react";

const exploreLinks = [
  { href: "/water-data", label: "Water Data" },
  { href: "/global-map", label: "Global Map" },
  { href: "/countries", label: "Countries" },
  { href: "/india", label: "India" },
  { href: "/pollution", label: "Pollution" },
  { href: "/water-crisis", label: "Water Crisis" },
];

const learnLinks = [
  { href: "/learn", label: "Learn" },
  { href: "/sources", label: "Data Sources" },
  { href: "/search", label: "Search" },
];

export default function Footer() {
  return (
    <footer className="bg-navy text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Droplets className="h-7 w-7 text-cyan-accent" />
              <span className="text-lg font-bold text-white tracking-tight">
                Aqua<span className="text-cyan-accent">Guard</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-slate-500">
              Empowering communities with real water quality data, global
              sanitation statistics, and pollution tracking to drive clean water
              action worldwide.
            </p>
          </div>

          {/* Explore */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5">
              {exploreLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-500 hover:text-cyan-accent transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Learn */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Learn
            </h3>
            <ul className="space-y-2.5">
              {learnLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-500 hover:text-cyan-accent transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-slate-600">
              Data sourced from WHO, UNICEF JMP, World Bank, and government
              agencies. See{" "}
              <Link
                href="/sources"
                className="text-cyan-accent/70 hover:text-cyan-accent"
              >
                Sources
              </Link>{" "}
              for full attribution.
            </p>
            <p className="text-xs text-slate-600">
              &copy; {new Date().getFullYear()} AquaGuard. Built for SDG 6 —
              Clean Water &amp; Sanitation.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
