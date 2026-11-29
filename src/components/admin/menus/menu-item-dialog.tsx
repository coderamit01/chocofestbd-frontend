"use client";

import { useState } from "react";
import { FormDialog } from "@/components/shared/form-dialog";
import { ToggleSwitch } from "@/components/shared/toggle-switch";
import { Button } from "@/components/ui/button";
import { MENU_BADGE_MAX, MENU_LABEL_MAX, MENU_TYPE_LABELS, MENU_TYPE_STYLES } from "@/config/menus";
import { formStyles } from "@/lib/form-styles";
import { isMenuUrl } from "@/lib/menus";
import { cn } from "@/lib/utils";
import type { MenuItem } from "@/types/menu";

type MenuItemDialogProps = {
  item: MenuItem | null;
  isHeader: boolean;
  onClose: () => void;
  onSave: (item: MenuItem) => void;
};

export function MenuItemDialog({ item, isHeader, onClose, onSave }: MenuItemDialogProps) {
  return item ? <MenuItemForm key={item.id} item={item} isHeader={isHeader} onClose={onClose} onSave={onSave} /> : null;
}

function MenuItemForm({ item, isHeader, onClose, onSave }: MenuItemDialogProps & { item: MenuItem }) {
  const [values, setValues] = useState(item);
  const [errors, setErrors] = useState({ label: false, url: false });
  const linked = values.type !== "CUSTOM";
  const typeName = MENU_TYPE_LABELS[values.type];

  const set = (patch: Partial<MenuItem>) => {
    setValues((current) => ({ ...current, ...patch }));
    setErrors({ label: false, url: false });
  };

  const save = () => {
    const label = values.label.trim();
    const url = values.url.trim();
    const problems = { label: !label, url: !isMenuUrl(url) };
    if (problems.label || problems.url) {
      setErrors(problems);
      return;
    }
    onSave({ ...values, label, url, badge: isHeader ? values.badge.trim() : "" });
  };

  return (
    <FormDialog
      open
      onOpenChange={(open) => !open && onClose()}
      title="Edit menu item"
      className="sm:max-w-130"
      footer={
        <>
          <Button variant="soft" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={save}>Save item</Button>
        </>
      }
    >
      <div className={formStyles.field}>
        <label htmlFor="menu-edit-label" className={formStyles.label}>
          Label<span className={formStyles.required}>*</span>
        </label>
        <input
          id="menu-edit-label"
          maxLength={MENU_LABEL_MAX}
          value={values.label}
          aria-invalid={errors.label || undefined}
          onChange={(event) => set({ label: event.target.value })}
          className={formStyles.input}
        />
        {errors.label && <span className={formStyles.error}>Label is required.</span>}
      </div>

      <div className={formStyles.field}>
        <label htmlFor="menu-edit-url" className={formStyles.label}>
          Link
          <span className={cn("ml-1.5 rounded-[6px] px-[7px] py-0.5 text-[11px] leading-[1.4] font-semibold", MENU_TYPE_STYLES[values.type])}>
            {typeName}
          </span>
        </label>
        <input
          id="menu-edit-url"
          value={values.url}
          readOnly={linked}
          aria-invalid={errors.url || undefined}
          onChange={(event) => set({ url: event.target.value })}
          className={cn(formStyles.input, linked && "cursor-default text-ink-3 focus:border-input focus:bg-surface-2 focus:shadow-none")}
        />
        {errors.url ? (
          <span className={formStyles.error}>Start with / or https://</span>
        ) : (
          linked && (
            <span className={formStyles.hint}>
              Linked to the {typeName.toLowerCase()}
              {values.type === "CATEGORY" ? " — the URL updates if its slug changes." : "."}
            </span>
          )
        )}
      </div>

      {isHeader && (
        <div className={formStyles.field}>
          <label htmlFor="menu-edit-badge" className={formStyles.label}>
            Badge <span className="font-normal text-ink-3">optional</span>
          </label>
          <input
            id="menu-edit-badge"
            maxLength={MENU_BADGE_MAX}
            placeholder="e.g. New, Sale, Hot"
            value={values.badge}
            onChange={(event) => set({ badge: event.target.value })}
            className={formStyles.input}
          />
          <span className={formStyles.hint}>A small orange tag next to the menu item.</span>
        </div>
      )}

      <div className="flex flex-col gap-3">
        <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm text-ink">
          <input type="checkbox" checked={values.newTab} onChange={(event) => set({ newTab: event.target.checked })} />
          Open in a new tab
        </label>
        <ToggleSwitch checked={values.visible} onChange={(visible) => set({ visible })} label={<span className="order-last">Visible on website</span>} />
      </div>
    </FormDialog>
  );
}
