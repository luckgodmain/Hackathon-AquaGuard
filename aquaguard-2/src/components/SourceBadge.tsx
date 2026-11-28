import {
  ShieldCheck,
  Landmark,
  Globe,
  Users,
  GraduationCap,
  HelpCircle,
} from "lucide-react";

export type SourceType =
  | "verified"
  | "government"
  | "international"
  | "community"
  | "educational"
  | "unavailable";

interface SourceBadgeProps {
  type: SourceType;
  label: string;
}

const config: Record<
  SourceType,
  { className: string; Icon: React.ComponentType<{ className?: string }> }
> = {
  verified: { className: "source-badge-verified", Icon: ShieldCheck },
  government: { className: "source-badge-government", Icon: Landmark },
  international: { className: "source-badge-international", Icon: Globe },
  community: { className: "source-badge-community", Icon: Users },
  educational: { className: "source-badge-educational", Icon: GraduationCap },
  unavailable: { className: "source-badge-unavailable", Icon: HelpCircle },
};

export default function SourceBadge({ type, label }: SourceBadgeProps) {
  const { className, Icon } = config[type] ?? config.unavailable;

  return (
    <span className={`source-badge ${className}`}>
      <Icon className="h-3 w-3" />
      {label}
    </span>
  );
}
