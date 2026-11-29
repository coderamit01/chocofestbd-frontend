import { Icon } from "@/components/shared/icon";
import { FOOTER_LOCATIONS, toHeaderPreview } from "@/lib/menus";
import { cn } from "@/lib/utils";
import type { MenuLocation, Menus, MenuStoreDetails } from "@/types/menu";

type MenuPreviewProps = { menus: Menus; location: MenuLocation; store: MenuStoreDetails };

const logoClass = "flex-none font-heading text-lg leading-none font-bold text-choco";
const columnHeadingClass = "mb-[3px] font-heading text-[13.5px] leading-[1.2] font-semibold text-ink";

export function MenuPreview({ menus, location, store }: MenuPreviewProps) {
  const logo = store.storeName || "ChocoFest";

  return (
    <div className="flex flex-col gap-3 border-t border-line bg-surface-2/50 px-6 pt-5 pb-6">
      <div className="flex items-center justify-between gap-2">
        <h3 className="font-heading text-[15px] leading-[1.3] font-semibold text-ink">Live preview</h3>
        <span className="text-xs text-ink-3">How it looks on chocofestbd.com</span>
      </div>

      {location === "header" ? (
        <div className="flex items-center gap-6 overflow-hidden rounded-[14px] bg-surface px-5 py-3.5 shadow-[inset_0_0_0_1px_var(--line)]">
          <span className={logoClass}>{logo}</span>
          <nav aria-label="Header menu preview" className="flex flex-wrap items-center gap-5">
            {toHeaderPreview(menus.header.items).map((item) => (
              <span key={item.id} className="inline-flex items-center gap-1 text-[13.5px] leading-none font-medium whitespace-nowrap text-ink">
                {item.label}
                {item.hasChildren && <Icon name="chevronDown" size={13} strokeWidth={1.8} />}
                {item.badge && (
                  <i className="ml-0.5 rounded-full bg-brand px-1.5 py-0.5 text-[10px] font-bold text-white not-italic">{item.badge}</i>
                )}
              </span>
            ))}
          </nav>
        </div>
      ) : (
        <div className="grid grid-cols-[1.4fr_repeat(4,minmax(0,1fr))] gap-5 rounded-[14px] bg-surface p-5 shadow-[inset_0_0_0_1px_var(--line)] max-[1180px]:grid-cols-2">
          <div className="flex min-w-0 flex-col gap-[7px] text-[12.5px] text-ink-2">
            <span className={logoClass}>{logo}</span>
            <p className="mt-1 text-[12.5px] leading-normal text-ink-2">{store.footerText}</p>
          </div>
          {FOOTER_LOCATIONS.map((key) => {
            const column = menus[key];
            return (
              <div
                key={key}
                className={cn(
                  "flex min-w-0 flex-col gap-[7px] text-[12.5px] text-ink-2",
                  key === location && "-m-2 rounded-[10px] bg-brand-50/60 p-2 shadow-[inset_0_0_0_1.5px_var(--brand)]",
                  !column.visible && "opacity-45"
                )}
              >
                <b className={columnHeadingClass}>{column.title || "Untitled"}</b>
                {column.items
                  .filter((item) => item.visible)
                  .map((item) => (
                    <span key={item.id} className="truncate">
                      {item.label}
                    </span>
                  ))}
                {!column.visible && <em className="text-[11px] text-danger not-italic">Hidden</em>}
              </div>
            );
          })}
          <div className="flex min-w-0 flex-col gap-[7px] text-[12.5px] text-ink-2">
            <b className={columnHeadingClass}>Contact</b>
            {store.phone && <span>{store.phone}</span>}
            {store.whatsapp && <span className="tabular-nums">{store.whatsapp}</span>}
            {store.email && <span className="truncate">{store.email}</span>}
            {store.hours && <span>{store.hours}</span>}
          </div>
        </div>
      )}
    </div>
  );
}
