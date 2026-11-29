"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";
import { saveShopByCategoryAction } from "@/actions/shop-by-category.actions";
import { SettingsTile } from "@/components/admin/settings/settings-field";
import { Icon } from "@/components/shared/icon";
import { MonoThumb } from "@/components/shared/mono-thumb";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { SHOP_BY_CATEGORY_MAX } from "@/config/shop-by-category";
import { cn } from "@/lib/utils";
import type { Category } from "@/types/category";

const squareButton = cn(buttonVariants({ variant: "square", size: "icon-md" }), "rounded-[9px]");
const moveButton = cn(buttonVariants({ variant: "ghost", size: "icon-sm" }), "h-5.5 w-6.5");

type ShopByCategoryManagerProps = {
  /** All categories in tree order, with their depth (0 = main category) */
  rows: { category: Category; depth: number }[];
  categoryIds: string[];
};

export function ShopByCategoryManager({ rows, categoryIds: initial }: ShopByCategoryManagerProps) {
  const categories = rows.map((row) => row.category);
  const depthOf = new Map(rows.map((row) => [row.category.id, row.depth]));
  const [saved, setSaved] = useState(initial);
  const [ids, setIds] = useState(initial);
  const [picked, setPicked] = useState<Set<string>>(new Set());
  const [isSaving, startSaving] = useTransition();

  const byId = new Map(categories.map((category) => [category.id, category]));
  const dirty = ids.join() !== saved.join();
  const room = SHOP_BY_CATEGORY_MAX - ids.length;
  const available = categories.filter((category) => !ids.includes(category.id));
  const pickedIds = available.filter((category) => picked.has(category.id)).map((category) => category.id);
  const missing = ids.filter((id) => !byId.has(id));

  const toggle = (id: string) =>
    setPicked((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const add = () => {
    const added = pickedIds.slice(0, room);
    if (!added.length) return;
    setIds([...ids, ...added]);
    setPicked(new Set());
    toast.success(added.length < pickedIds.length ? `${added.length} added — the list is full` : `${added.length} categor${added.length > 1 ? "ies" : "y"} added`);
  };

  const move = (index: number, direction: -1 | 1) => {
    const next = ids.slice();
    [next[index], next[index + direction]] = [next[index + direction], next[index]];
    setIds(next);
  };

  const save = () =>
    startSaving(async () => {
      const result = await saveShopByCategoryAction(ids);
      if (result.success) {
        setSaved(ids);
        toast.success("Shop by category saved", { description: "The home page updates in a moment" });
      } else {
        toast.error("Couldn’t save", { description: result.message });
      }
    });

  return (
    <section className="flex flex-col overflow-hidden rounded-xl bg-card">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line px-6 py-5.5">
        <div className="flex min-w-0 items-center gap-3">
          <SettingsTile icon="grid" tone="brand" iconSize={20} />
          <div className="flex min-w-0 flex-col gap-[3px]">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="font-heading text-xl leading-[1.3] font-semibold text-ink">Shop by category</h2>
              {dirty && (
                <Badge variant="warning" size="sm">
                  Unsaved changes
                </Badge>
              )}
            </div>
            <p className="text-[12.5px] text-ink-3">Categories shown on the home page, in this order. With none picked the section is hidden.</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="soft" onClick={() => setIds(saved)} disabled={!dirty || isSaving}>
            Discard
          </Button>
          <Button onClick={save} disabled={!dirty || missing.length > 0} aria-busy={isSaving || undefined}>
            <Icon name="check" size={16} strokeWidth={1.8} />
            {isSaving ? "Saving…" : "Save"}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-[300px_minmax(0,1fr)] max-[1180px]:grid-cols-1">
        <div className="flex flex-col gap-3.5 border-r border-line bg-surface-2/50 py-5.5 pr-5 pl-6 max-[1180px]:border-r-0 max-[1180px]:border-b">
          <h3 className="font-heading text-[15px] leading-[1.3] font-semibold text-ink">All categories</h3>
          <div className="flex max-h-[420px] flex-col gap-0.5 overflow-auto rounded-[12px] bg-surface p-1.5 shadow-[inset_0_0_0_1px_var(--line)]">
            {available.length === 0 && (
              <p className="p-3 text-[12.5px] text-ink-3">{categories.length ? "All categories are on the home page." : "No categories yet."}</p>
            )}
            {available.map((category) => (
              <label
                key={category.id}
                className="flex cursor-pointer items-center gap-2.5 rounded-[9px] p-2 text-sm hover:bg-surface-2"
                style={{ paddingLeft: 8 + (depthOf.get(category.id) ?? 0) * 18 }}
              >
                <input type="checkbox" checked={picked.has(category.id)} onChange={() => toggle(category.id)} />
                <MonoThumb item={category} className="size-8 rounded-[8px] text-[11px]" />
                <span className="flex min-w-0 flex-1 flex-col gap-px">
                  <span className="truncate text-ink">{category.name}</span>
                  <small className="truncate text-xs text-ink-3">
                    {category.parent ? `in ${category.parent.name} · ` : ""}
                    {category._count.products} products
                  </small>
                </span>
                {!category.isActive && (
                  <Badge variant="neutral" size="sm">
                    Hidden
                  </Badge>
                )}
              </label>
            ))}
          </div>
          <div className="flex items-center justify-between gap-2">
            <Button variant="link" size="sm" disabled={!available.length} onClick={() => setPicked(new Set(available.map((category) => category.id)))}>
              Select all
            </Button>
            <Button variant="tint" size="sm" onClick={add} disabled={!pickedIds.length || room <= 0}>
              <Icon name="plus" size={15} strokeWidth={1.8} />
              Add{pickedIds.length ? ` (${pickedIds.length})` : ""}
            </Button>
          </div>
          {room <= 0 && <span className="text-[12.5px] text-ink-3">The list is full. Remove a category to add another.</span>}
        </div>

        <div className="flex min-w-0 flex-col gap-3.5 px-6 py-5.5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-heading text-[15px] leading-[1.3] font-semibold text-ink">On the home page</h3>
            <span className="text-xs text-ink-3 tabular-nums">
              {ids.length} / {SHOP_BY_CATEGORY_MAX}
            </span>
          </div>

          {ids.length > 0 ? (
            <ol aria-label="Categories on the home page" className="flex flex-col gap-2">
              {ids.map((id, index) => {
                const category = byId.get(id);
                const name = category?.name ?? "Removed category";

                return (
                  <li
                    key={id}
                    className={cn(
                      "flex items-center gap-3 rounded-[14px] bg-surface py-2 pr-2.5 pl-2 shadow-[inset_0_0_0_1px_var(--line)]",
                      !category && "shadow-[inset_0_0_0_1.5px_var(--danger)]",
                      category && !category.isActive && "opacity-55"
                    )}
                  >
                    <span className="flex flex-col">
                      <button type="button" aria-label={`Move ${name} up`} disabled={index === 0} onClick={() => move(index, -1)} className={moveButton}>
                        <Icon name="chevronUp" size={14} strokeWidth={1.8} className="size-3.5" />
                      </button>
                      <button
                        type="button"
                        aria-label={`Move ${name} down`}
                        disabled={index === ids.length - 1}
                        onClick={() => move(index, 1)}
                        className={moveButton}
                      >
                        <Icon name="chevronDown" size={14} strokeWidth={1.8} className="size-3.5" />
                      </button>
                    </span>
                    <span className="w-5 text-center font-semibold text-ink-3 tabular-nums">{index + 1}</span>
                    {category ? (
                      <MonoThumb item={category} className="size-11 text-sm" />
                    ) : (
                      <span className="flex size-11 flex-none items-center justify-center rounded-[10px] bg-danger-soft text-danger">
                        <Icon name="alert" size={18} strokeWidth={1.8} />
                      </span>
                    )}
                    <span className="flex min-w-0 flex-1 flex-col gap-[3px]">
                      <span className="flex min-w-0 items-center gap-2">
                        <b className="truncate text-sm leading-[1.3] font-semibold text-ink">{name}</b>
                        {category && !category.isActive && (
                          <Badge variant="neutral" size="sm">
                            Hidden on website
                          </Badge>
                        )}
                        {category && !category.image && (
                          <Badge variant="warning" size="sm">
                            No image
                          </Badge>
                        )}
                      </span>
                      <span className="truncate text-xs text-ink-3">
                        {category
                          ? `${category.parent ? `Sub-category of ${category.parent.name} · ` : ""}${category._count.products} products · /category/${category.slug}`
                          : "This category was deleted. Remove it to save."}
                      </span>
                    </span>
                    <button
                      type="button"
                      aria-label={`Remove ${name}`}
                      onClick={() => setIds(ids.filter((item) => item !== id))}
                      className={squareButton}
                    >
                      <Icon name="trash" size={16} strokeWidth={1.8} className="size-4" />
                    </button>
                  </li>
                );
              })}
            </ol>
          ) : (
            <div className="flex flex-col items-center gap-1.5 rounded-[14px] border-[1.5px] border-dashed border-line-dash px-4 py-10 text-center text-ink-3">
              <Icon name="grid" size={22} strokeWidth={1.8} />
              <b className="text-ink">No categories yet</b>
              <span className="text-[12.5px]">Pick categories on the left and add them. Until then the section is hidden.</span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
