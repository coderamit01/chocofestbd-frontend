import { SettingsTile } from "@/components/admin/settings/settings-field";
import { Badge } from "@/components/ui/badge";
import { MENU_LOCATIONS } from "@/config/menus";
import { cn } from "@/lib/utils";
import type { MenuLocation, Menus } from "@/types/menu";

type MenuLocationsProps = {
  menus: Menus;
  active: MenuLocation;
  onSelect: (location: MenuLocation) => void;
};

export function MenuLocations({ menus, active, onSelect }: MenuLocationsProps) {
  return (
    <section className="rounded-xl bg-card p-3">
      <p className="px-2.5 pt-2 pb-2.5 text-xs font-semibold tracking-[0.06em] text-ink-3 uppercase">Menu locations</p>
      <div role="tablist" aria-label="Menu locations" className="flex flex-col gap-1">
        {MENU_LOCATIONS.map((location) => {
          const on = location.key === active;
          const sub = location.key === "header" ? location.sub : `${location.sub} · ${menus[location.key as Exclude<MenuLocation, "header">].title}`;

          return (
            <button
              key={location.key}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => onSelect(location.key)}
              className={cn(
                "flex w-full cursor-pointer items-center gap-3 rounded-[14px] p-2.5 text-ink transition-colors outline-none hover:bg-surface-2 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-brand/30",
                on && "bg-brand-50 shadow-[inset_0_0_0_1px_var(--brand-200)] hover:bg-brand-50"
              )}
            >
              <SettingsTile icon={location.icon} tone={location.tone} iconSize={18} />
              <span className="flex min-w-0 flex-1 flex-col gap-[3px] text-left">
                <b className="text-sm leading-[1.2] font-semibold">{location.name}</b>
                <small className="truncate text-xs text-ink-3">{sub}</small>
              </span>
              <Badge variant="neutral" size="sm">
                {menus[location.key].items.length}
              </Badge>
            </button>
          );
        })}
      </div>
    </section>
  );
}
