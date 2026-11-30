import Link from "next/link";
import { Icon } from "@/components/shared/icon";
import { MEGA_MENU_COPY } from "@/config/store-header";
import type { StoreCategory } from "@/types/store";

type MegaCategoryPanelProps = {
  category: StoreCategory;
  onNavigate: () => void;
};

export function MegaCategoryPanel({ category, onNavigate }: MegaCategoryPanelProps) {
  const links = category.subcategories.length
    ? category.subcategories
    : [{ label: MEGA_MENU_COPY.allLabel(category.name), href: category.href }];

  return (
    <div className="block min-h-0 overflow-y-auto px-3 py-2.5">
      <div className="grid grid-cols-3 content-start gap-x-2">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={onNavigate}
            className="group flex items-center justify-between gap-2 rounded-[10px] px-2.5 py-[7px] text-sm text-[#3f3531] no-underline transition-[background-color,color] duration-150 hover:bg-[#fff5ef] hover:text-[#c2410c] focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-[rgba(238,86,21,.3)]"
          >
            <span className="min-w-0">{link.label}</span>
            <Icon
              name="chevronRight"
              size={14}
              strokeWidth={1.8}
              className="flex-none -translate-x-1 text-brand opacity-0 transition-[opacity,transform] duration-150 group-hover:translate-x-0 group-hover:opacity-100"
            />
          </Link>
        ))}
      </div>
    </div>
  );
}
