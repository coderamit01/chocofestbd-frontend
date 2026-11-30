"use client";

import { Icon } from "@/components/shared/icon";
import { cn } from "@/lib/utils";

type FeaturedStarButtonProps = {
  name: string;
  featured: boolean;
  disabled?: boolean;
  onChange: (featured: boolean) => void;
};

export function FeaturedStarButton({ name, featured, disabled, onChange }: FeaturedStarButtonProps) {
  return (
    <button
      type="button"
      aria-pressed={featured}
      aria-label={featured ? `Remove ${name} from featured` : `Mark ${name} as featured`}
      title={featured ? "Featured" : "Mark as featured"}
      disabled={disabled}
      onClick={() => onChange(!featured)}
      className={cn(
        "flex size-9 items-center justify-center rounded-[10px] transition-colors outline-none hover:bg-surface-2 focus-visible:shadow-focus disabled:pointer-events-none disabled:opacity-45",
        featured ? "text-[#f0a500]" : "text-ink-4 hover:text-[#f0a500]"
      )}
    >
      <Icon name="star" size={20} strokeWidth={1.8} className={cn("transition-[fill]", featured ? "fill-current" : "fill-none")} />
    </button>
  );
}
