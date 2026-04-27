import { BadgeCheck, ShieldCheck, Award } from "lucide-react";
import { cn } from "@/lib/utils";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

export type TrustLevel = "bronze" | "silver" | "gold";

interface TrustBadgeProps {
  level?: TrustLevel;
  showText?: boolean;
  className?: string;
}

const levelConfig = {
  bronze: {
    icon: BadgeCheck,
    color: "text-orange-600",
    bg: "bg-orange-50",
    border: "border-orange-100",
    label: "Bronze",
    description: "Email verified store",
  },
  silver: {
    icon: ShieldCheck,
    color: "text-slate-500",
    bg: "bg-slate-50",
    border: "border-slate-100",
    label: "Silver",
    description: "Phone verified store",
  },
  gold: {
    icon: Award,
    color: "text-amber-500",
    bg: "bg-amber-50",
    border: "border-amber-100",
    label: "Gold Verified",
    description: "Trusted & National ID verified store",
  },
};

export const TrustBadge = ({ level = "bronze", showText = false, className }: TrustBadgeProps) => {
  const config = levelConfig[level];
  const Icon = config.icon;

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <div
            className={cn(
              "inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-[9px] font-bold uppercase tracking-wider transition-all cursor-help whitespace-nowrap",
              config.bg,
              config.color,
              config.border,
              className
            )}
          >
            <Icon className="size-3 shrink-0" />
            <span>{config.label}</span>
          </div>
        </TooltipTrigger>
        <TooltipContent side="top" className="text-xs">
          <p className="font-bold">{config.label}</p>
          <p className="text-neutral-400">{config.description}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};
