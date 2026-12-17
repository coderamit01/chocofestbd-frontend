import { cn } from "cn";
import { Icon } from "@/components/shared/icon";
import type { ListingFilterVariant } from "@/types/store-listing";

type FilterOptionProps = {
  label: string;
  selected: boolean;
  onToggle: () => void;
  variant: ListingFilterVariant;
};

export function FilterOption({ label, selected, onToggle, variant }: FilterOptionProps) {
  const sheet = variant === "sheet";

  return (
    <button
      type="button"
      onClick={onToggle}
      role="checkbox"
      aria-checked={selected}
      className={cn(
        "flex min-h-10 cursor-pointer items-center gap-2.5 text-left font-sans text-[13.5px] leading-[1.2] font-normal text-[#3f3531] hover:bg-[#faf6f3]",
        sheet ? "rounded-full border border-[#e7e0da] bg-transparent px-3.5" : "rounded-[10px] border-0 bg-transparent px-2",
        selected && "font-medium text-ink",
        selected && sheet && "border-brand bg-brand-50 text-[#9a3412] hover:bg-brand-50",
      )}
    >
      {!sheet && (
        <span
          aria-hidden="true"
          className={cn(
            "flex size-5 flex-none items-center justify-center rounded-[6px] border-[1.5px] border-[#d6cdc6] bg-white text-transparent transition-all duration-150",
            selected && "border-brand bg-brand text-white",
          )}
        >
          <Icon name="check" size={12} strokeWidth={3.2} />
        </span>
      )}
      <span className={sheet ? "flex-none" : "flex-1"}>{label}</span>
    </button>
  );
}
