"use client";

import { useMemo, useState, useTransition } from "react";
import { toast } from "sonner";
import { saveMenusAction } from "@/actions/menu.actions";
import { SettingsTile } from "@/components/admin/settings/settings-field";
import { DangerDialog } from "@/components/shared/danger-dialog";
import { Icon } from "@/components/shared/icon";
import { ToggleSwitch } from "@/components/shared/toggle-switch";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MENU_LABEL_MAX, MENU_LIMITS, MENU_LOCATIONS } from "@/config/menus";
import { formStyles } from "@/lib/form-styles";
import {
  hasDropdownItems,
  isHeaderLocation,
  menuErrorKey,
  moveMenuItem,
  removeMenuItem,
  sameMenus,
} from "@/lib/menus";
import type { FooterMenu, MenuItem, MenuLocation, MenuPickOption, Menus, MenuStoreDetails } from "@/types/menu";
import { MenuAddPanel } from "./menu-add-panel";
import { MenuItemDialog } from "./menu-item-dialog";
import { MenuItemRow } from "./menu-item-row";
import { MenuLocations } from "./menu-locations";
import { MenuPreview } from "./menu-preview";
import { MenuSettingsSource } from "./menu-settings-source";

type MenusManagerProps = {
  menus: Menus;
  categoryOptions: MenuPickOption[];
  pageOptions: MenuPickOption[];
  store: MenuStoreDetails;
  canEditSettings: boolean;
};

export function MenusManager({ menus: initial, categoryOptions, pageOptions, store, canEditSettings }: MenusManagerProps) {
  const [saved, setSaved] = useState(initial);
  const [menus, setMenus] = useState(initial);
  const [location, setLocation] = useState<MenuLocation>("header");
  const [editing, setEditing] = useState<MenuItem | null>(null);
  const [removing, setRemoving] = useState<MenuItem | null>(null);
  const [errorKeys, setErrorKeys] = useState<Set<string>>(new Set());
  const [isSaving, startSaving] = useTransition();

  const isHeader = isHeaderLocation(location);
  const meta = MENU_LOCATIONS.find((item) => item.key === location)!;
  const menu = menus[location];
  const items = menu.items;
  const dirty = !sameMenus(menus, saved);
  const limit = isHeader ? MENU_LIMITS.header : MENU_LIMITS.footer;
  const knownCategories = useMemo(() => new Set(categoryOptions.map((option) => option.categoryId)), [categoryOptions]);

  const setItems = (next: MenuItem[]) => {
    setMenus((current) => ({ ...current, [location]: { ...current[location], items: next } }));
    setErrorKeys(new Set());
  };

  const setColumn = (patch: Partial<FooterMenu>) =>
    setMenus((current) => ({ ...current, [location]: { ...current[location], ...patch } }));

  const updateItem = (id: string, patch: Partial<MenuItem>) => setItems(items.map((item) => (item.id === id ? { ...item, ...patch } : item)));

  const add = (added: MenuItem[], summary: string) => {
    const room = limit - items.length;
    if (room <= 0) return;
    setItems([...items, ...added.slice(0, room)]);
    toast.success(added.length > room ? `${room} added — the menu is full` : summary, { description: meta.name });
  };

  const save = () => {
    if (!isHeader && !(menu as FooterMenu).title.trim()) {
      toast.error("Column heading is required", { description: meta.name });
      return;
    }

    startSaving(async () => {
      const result = await saveMenusAction(menus);
      if (result.success && result.menus) {
        setSaved(result.menus);
        setMenus(result.menus);
        toast.success("Menu saved", { description: `${meta.name} is live on chocofestbd.com` });
        return;
      }

      setErrorKeys(new Set(result.fieldErrors.map((error) => menuErrorKey(error.field))));
      toast.error("Couldn’t save menu", { description: result.fieldErrors[0]?.message ?? result.message });
    });
  };

  const discard = () => {
    setMenus(saved);
    setErrorKeys(new Set());
    toast.error("Changes discarded");
  };

  const confirmRemove = () => {
    if (!removing) return;
    setItems(removeMenuItem(items, removing.id));
    setRemoving(null);
    toast.error("Item removed");
  };

  return (
    <div className="flex items-start gap-5 max-[1180px]:flex-col">
      <aside className="sticky top-4 flex w-[300px] flex-none flex-col gap-4 max-[1180px]:static max-[1180px]:w-full">
        <MenuLocations menus={menus} active={location} onSelect={setLocation} />
        <MenuSettingsSource store={store} canEditSettings={canEditSettings} />
      </aside>

      <section className="flex min-w-0 flex-1 flex-col overflow-hidden rounded-xl bg-card max-[1180px]:w-full">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line px-6 py-5.5">
          <div className="flex min-w-0 items-center gap-3">
            <SettingsTile icon={meta.icon} tone={meta.tone} iconSize={20} />
            <div className="flex min-w-0 flex-col gap-[3px]">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-heading text-xl leading-[1.3] font-semibold text-ink">{meta.name}</h2>
                {dirty && (
                  <Badge variant="warning" size="sm">
                    Unsaved changes
                  </Badge>
                )}
              </div>
              <p className="text-[12.5px] text-ink-3">
                {isHeader
                  ? "Up to 2 levels. Sub-items appear in the dropdown under their parent."
                  : `Footer column ${location.slice(-1)} — a heading with a list of links.`}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="soft" onClick={discard} disabled={!dirty || isSaving}>
              Discard
            </Button>
            <Button onClick={save} disabled={!dirty} aria-busy={isSaving || undefined}>
              <Icon name="check" size={16} strokeWidth={1.8} />
              {isSaving ? "Saving…" : "Save menu"}
            </Button>
          </div>
        </div>

        {!isHeader && (
          <div className="flex flex-wrap gap-5 border-b border-line bg-surface-2/50 px-6 py-4.5">
            <div className={`${formStyles.field} flex-[1_1_260px]`}>
              <label htmlFor="menu-column-title" className={formStyles.label}>
                Column heading<span className={formStyles.required}>*</span>
              </label>
              <input
                id="menu-column-title"
                maxLength={MENU_LABEL_MAX}
                value={(menu as FooterMenu).title}
                aria-invalid={!(menu as FooterMenu).title.trim() || undefined}
                onChange={(event) => setColumn({ title: event.target.value })}
                className={`${formStyles.input} bg-surface`}
              />
              <span className={formStyles.hint}>Shown above the links in the footer.</span>
            </div>
            <ToggleSwitch
              className="flex-none self-center whitespace-nowrap"
              checked={(menu as FooterMenu).visible}
              onChange={(visible) => setColumn({ visible })}
              label={<span className="order-last">Show this column</span>}
            />
          </div>
        )}

        <div className="grid grid-cols-[300px_minmax(0,1fr)] max-[1180px]:grid-cols-1">
          <MenuAddPanel key={location} categoryOptions={categoryOptions} pageOptions={pageOptions} full={items.length >= limit} onAdd={add} />

          <div className="flex min-w-0 flex-col gap-3.5 px-6 py-5.5">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-heading text-[15px] leading-[1.3] font-semibold text-ink">Menu structure</h3>
              <span className="text-xs text-ink-3">{isHeader ? "Use the indent button to make a dropdown item" : `${items.length} links`}</span>
            </div>

            {items.length > 0 ? (
              <ol aria-label="Menu items" className="flex flex-col gap-2">
                {items.map((item, index) => (
                  <MenuItemRow
                    key={item.id}
                    item={item}
                    isFirst={index === 0}
                    isLast={index === items.length - 1}
                    canNest={isHeader}
                    missingCategory={item.type === "CATEGORY" && !knownCategories.has(item.categoryId)}
                    hasError={errorKeys.has(`${location}.${index}`)}
                    onMove={(direction) => setItems(moveMenuItem(items, index, direction))}
                    onNest={() => updateItem(item.id, { level: item.level === 1 ? 0 : 1 })}
                    onToggle={(visible) => updateItem(item.id, { visible })}
                    onEdit={() => setEditing(item)}
                    onRemove={() => setRemoving(item)}
                  />
                ))}
              </ol>
            ) : (
              <div className="flex flex-col items-center gap-1.5 rounded-[14px] border-[1.5px] border-dashed border-line-dash px-4 py-10 text-center text-ink-3">
                <Icon name="menus" size={22} strokeWidth={1.8} />
                <b className="text-ink">No items yet</b>
                <span className="text-[12.5px]">Pick categories or pages on the left and add them.</span>
              </div>
            )}
          </div>
        </div>

        <MenuPreview menus={menus} location={location} store={store} />
      </section>

      <MenuItemDialog
        item={editing}
        isHeader={isHeader}
        onClose={() => setEditing(null)}
        onSave={(item) => {
          updateItem(item.id, item);
          setEditing(null);
          toast.success("Item updated", { description: item.label });
        }}
      />

      <DangerDialog
        open={!!removing}
        title={`Remove “${removing?.label ?? ""}”?`}
        description={`It is removed from this menu only — the page or category itself is not deleted.${
          removing && isHeader && hasDropdownItems(items, removing.id) ? " Its dropdown items move up to the top level." : ""
        }`}
        confirmLabel="Remove"
        isPending={false}
        onOpenChange={(open) => !open && setRemoving(null)}
        onConfirm={confirmRemove}
      />
    </div>
  );
}
