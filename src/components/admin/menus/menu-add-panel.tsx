"use client";

import { useState } from "react";
import { Icon } from "@/components/shared/icon";
import { Button } from "@/components/ui/button";
import { MENU_LABEL_MAX, MENU_SOURCES } from "@/config/menus";
import { formStyles } from "@/lib/form-styles";
import { isMenuUrl, newMenuItemId, toMenuItem } from "@/lib/menus";
import { cn } from "@/lib/utils";
import type { MenuItem, MenuPickOption, MenuSource } from "@/types/menu";

type MenuAddPanelProps = {
  categoryOptions: MenuPickOption[];
  pageOptions: MenuPickOption[];
  full: boolean;
  onAdd: (items: MenuItem[], summary: string) => void;
};

const EMPTY_CUSTOM = { label: "", url: "", newTab: false };

export function MenuAddPanel({ categoryOptions, pageOptions, full, onAdd }: MenuAddPanelProps) {
  const [source, setSource] = useState<MenuSource>("category");
  const [picked, setPicked] = useState<Set<string>>(new Set());
  const [custom, setCustom] = useState(EMPTY_CUSTOM);
  const [errors, setErrors] = useState({ label: false, url: false });

  const options = source === "page" ? pageOptions : categoryOptions;
  const pickedOptions = options.filter((option) => picked.has(option.key));

  const changeSource = (next: MenuSource) => {
    setSource(next);
    setPicked(new Set());
  };

  const toggle = (key: string) =>
    setPicked((current) => {
      const next = new Set(current);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });

  const addPicked = () => {
    if (source === "custom" || !pickedOptions.length) return;
    onAdd(
      pickedOptions.map((option) => toMenuItem(option, source)),
      `${pickedOptions.length} item${pickedOptions.length > 1 ? "s" : ""} added`
    );
    setPicked(new Set());
  };

  const addCustom = () => {
    const label = custom.label.trim();
    const url = custom.url.trim();
    const problems = { label: !label, url: !isMenuUrl(url) };
    if (problems.label || problems.url) {
      setErrors(problems);
      return;
    }

    onAdd(
      [{ id: newMenuItemId(), label, type: "CUSTOM", categoryId: null, url, level: 0, badge: "", newTab: custom.newTab, visible: true }],
      "Link added"
    );
    setCustom(EMPTY_CUSTOM);
  };

  return (
    <div className="flex flex-col gap-3.5 border-r border-line bg-surface-2/50 py-5.5 pr-5 pl-6 max-[1180px]:border-r-0 max-[1180px]:border-b">
      <h3 className="font-heading text-[15px] leading-[1.3] font-semibold text-ink">Add items</h3>

      <div role="tablist" aria-label="Item source" className="grid w-full grid-cols-3 gap-1 rounded-[12px] bg-surface-2 p-1">
        {MENU_SOURCES.map((option) => (
          <button
            key={option.value}
            type="button"
            role="tab"
            aria-selected={option.value === source}
            onClick={() => changeSource(option.value)}
            className={cn(
              "h-8 cursor-pointer rounded-[9px] px-1.5 text-[12.5px] leading-none font-medium whitespace-nowrap",
              option.value === source ? "bg-surface text-ink shadow-seg" : "text-ink-2 hover:text-ink"
            )}
          >
            {option.label}
          </button>
        ))}
      </div>

      {source !== "custom" ? (
        <div className="flex flex-col gap-3">
          <div className="flex max-h-[330px] flex-col gap-0.5 overflow-auto rounded-[12px] bg-surface p-1.5 shadow-[inset_0_0_0_1px_var(--line)]">
            {options.length === 0 && <p className="p-3 text-[12.5px] text-ink-3">No categories yet.</p>}
            {options.map((option) => (
              <label key={option.key} className="flex cursor-pointer items-start gap-2.5 rounded-[9px] p-2 text-sm hover:bg-surface-2">
                <input type="checkbox" className="mt-px" checked={picked.has(option.key)} onChange={() => toggle(option.key)} />
                <span className="flex min-w-0 flex-col gap-px">
                  <span className="text-ink">{option.label}</span>
                  <small className="truncate text-xs text-ink-3">{option.url}</small>
                </span>
              </label>
            ))}
          </div>
          <div className="flex items-center justify-between gap-2">
            <Button variant="link" size="sm" onClick={() => setPicked(new Set(options.map((option) => option.key)))}>
              Select all
            </Button>
            <Button variant="tint" size="sm" onClick={addPicked} disabled={!pickedOptions.length || full}>
              <Icon name="plus" size={15} strokeWidth={1.8} />
              Add to menu{pickedOptions.length ? ` (${pickedOptions.length})` : ""}
            </Button>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          <div className={formStyles.field}>
            <label htmlFor="menu-custom-label" className={formStyles.label}>
              Label<span className={formStyles.required}>*</span>
            </label>
            <input
              id="menu-custom-label"
              maxLength={MENU_LABEL_MAX}
              placeholder="e.g. Ramadan offers"
              value={custom.label}
              aria-invalid={errors.label || undefined}
              onChange={(event) => {
                setCustom({ ...custom, label: event.target.value });
                setErrors({ ...errors, label: false });
              }}
              className={formStyles.input}
            />
            {errors.label && <span className={formStyles.error}>Label is required.</span>}
          </div>
          <div className={formStyles.field}>
            <label htmlFor="menu-custom-url" className={formStyles.label}>
              URL<span className={formStyles.required}>*</span>
            </label>
            <input
              id="menu-custom-url"
              placeholder="/offers or https://…"
              value={custom.url}
              aria-invalid={errors.url || undefined}
              onChange={(event) => {
                setCustom({ ...custom, url: event.target.value });
                setErrors({ ...errors, url: false });
              }}
              className={formStyles.input}
            />
            {errors.url && <span className={formStyles.error}>Start with / or https://</span>}
          </div>
          <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm text-ink">
            <input type="checkbox" checked={custom.newTab} onChange={(event) => setCustom({ ...custom, newTab: event.target.checked })} />
            Open in a new tab
          </label>
          <Button variant="tint" size="sm" className="self-end" onClick={addCustom} disabled={full}>
            <Icon name="plus" size={15} strokeWidth={1.8} />
            Add to menu
          </Button>
        </div>
      )}

      {full && <span className={formStyles.hint}>This menu is full. Remove an item to add more.</span>}
    </div>
  );
}
