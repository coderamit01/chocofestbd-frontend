import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export const analyticsCardClass = "flex min-w-0 flex-col rounded-xl bg-card";

export function AnalyticsCard({ className, children, label }: { className?: string; children: ReactNode; label?: string }) {
  return (
    <section aria-label={label} className={cn(analyticsCardClass, "gap-3.5 p-6 max-[900px]:p-4.5", className)}>
      {children}
    </section>
  );
}

type CardHeadingProps = { title: string; subtitle: string; size?: "sm" | "md" | "lg"; action?: ReactNode; className?: string };

const TITLE_SIZES = { sm: "text-[15px]", md: "text-base", lg: "text-[17px]" };

export function CardHeading({ title, subtitle, size = "md", action, className }: CardHeadingProps) {
  return (
    <div className={cn("flex flex-wrap items-center justify-between gap-3", className)}>
      <div className="flex flex-col gap-0.5">
        <h3 className={cn("font-heading leading-[1.3] font-semibold text-ink", TITLE_SIZES[size])}>{title}</h3>
        <span className="text-xs text-ink-3">{subtitle}</span>
      </div>
      {action}
    </div>
  );
}

const TONE_PILLS = {
  good: "bg-[#e7f6ec] text-[#1f7a44]",
  mid: "bg-[#fff4e0] text-[#9a5b00]",
  low: "bg-[#f4eee9] text-[#6f625c]",
};

/** Small coloured pill for search positions and ROAS */
export function TonePill({ tone, children }: { tone: keyof typeof TONE_PILLS; children: ReactNode }) {
  return (
    <span className={cn("inline-block min-w-[38px] rounded-[8px] px-2 py-[3px] text-center text-[12.5px] leading-[1.3] font-semibold tabular-nums", TONE_PILLS[tone])}>
      {children}
    </span>
  );
}
