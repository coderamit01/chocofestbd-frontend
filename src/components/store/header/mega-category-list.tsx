import { cn } from "cn";
import { Icon } from "@/components/shared/icon";
import type { StoreCategory } from "@/types/store";

type MegaCategoryListProps = {
  categories: StoreCategory[];
  activeIndex: number;
  onSelect: (index: number) => void;
};

export function MegaCategoryList({ categories, activeIndex, onSelect }: MegaCategoryListProps) {
  return (
    <div className="flex min-h-0 flex-col gap-0.5 overflow-y-auto overscroll-contain border-r border-[#f0ebe6] bg-[#fcfaf8] py-2.5 pr-2 pl-2.5 [scrollbar-color:#e2d6cd_transparent] [scrollbar-width:thin] after:sticky after:-bottom-2.5 after:-mt-7 after:block after:h-7 after:flex-none after:bg-linear-to-b after:from-transparent after:to-[#fcfaf8] after:content-[''] after:pointer-events-none">
      {categories.map((category, index) => {
        const active = index === activeIndex;
        return (
          <button
            key={category.href}
            type="button"
            aria-current={active}
            onMouseEnter={() => onSelect(index)}
            onFocus={() => onSelect(index)}
            onClick={() => onSelect(index)}
            className={cn(
              "flex flex-none cursor-pointer items-center gap-3 rounded-[12px] border-0 py-2 pr-2.5 pl-3.5 text-left font-sans text-sm leading-[1.2] font-medium",
              active
                ? "bg-white text-ink shadow-[0_1px_3px_rgba(34,21,16,.06)]"
                : "bg-transparent text-[#3f3531] hover:bg-white hover:text-ink hover:shadow-[0_1px_3px_rgba(34,21,16,.06)]",
            )}
          >
            <span className="min-w-0 flex-1">{category.name}</span>
            {category.count !== undefined && <span className="text-xs text-ink-3">{category.count}</span>}
            <Icon name="chevronRight" size={15} strokeWidth={1.8} className={active ? "text-brand" : "text-[#c9bdb5]"} />
          </button>
        );
      })}
    </div>
  );
}
