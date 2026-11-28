import SourceBadge, { type SourceType } from "./SourceBadge";

interface StatCardProps {
  number: string;
  description: string;
  source?: {
    type: SourceType;
    label: string;
  };
  year?: string | number;
}

export default function StatCard({
  number,
  description,
  source,
  year,
}: StatCardProps) {
  return (
    <div className="stat-card flex flex-col gap-3">
      <p className="text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-cyan-accent via-ocean to-marine-light bg-clip-text text-transparent leading-tight">
        {number}
      </p>
      <p className="text-sm text-muted leading-relaxed">{description}</p>
      <div className="flex items-center gap-2 mt-auto pt-2 border-t border-border">
        {source && <SourceBadge type={source.type} label={source.label} />}
        {year && (
          <span className="text-[0.65rem] text-muted/70 ml-auto">{year}</span>
        )}
      </div>
    </div>
  );
}
