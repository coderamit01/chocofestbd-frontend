"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Icon } from "@/components/shared/icon";
import { ToggleSwitch } from "@/components/shared/toggle-switch";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { BOUGHT_TOGETHER_LIMIT, BOUGHT_TOGETHER_SEARCH_RESULTS, storeProductPath } from "@/config/products";
import { SEARCH_DEBOUNCE_MS } from "@/config/search";
import { useDismiss } from "@/hooks/use-dismiss";
import { boughtTogetherStock, isSoldOut, sellingPrice } from "@/lib/product-display";
import { formStyles } from "@/lib/form-styles";
import { cn, formatTaka } from "@/lib/utils";
import { ProductClient } from "@/services/product.client";
import type { AdminProduct, BoughtTogetherProduct } from "@/types/product";
import { FormCard, type SectionProps } from "./form-card";

const squareButton = cn(buttonVariants({ variant: "square", size: "icon-sm" }), "size-7.5");

const toPick = ({ id, name, sku, price, discountPrice, stock, manageStock, stockStatus, status, thumbnail }: AdminProduct): BoughtTogetherProduct => ({
  id,
  name,
  sku,
  price,
  discountPrice,
  stock,
  manageStock,
  stockStatus,
  status,
  image: thumbnail,
});

function PickImage({ src, className }: { src: string | null; className: string }) {
  return (
    <span className={cn("flex flex-none items-center justify-center overflow-hidden rounded-lg bg-[#f8f6f4]", className)}>
      {src ? <img src={src} alt="" className="size-full object-contain" /> : <Icon name="image" size={16} strokeWidth={1.8} className="text-ink-4" />}
    </span>
  );
}

type BoughtTogetherSectionProps = SectionProps & {
  productId: string | null;
  previewSlug: string | null;
};

export function ProductBoughtTogetherSection({ values, set, errors, productId, previewSlug }: BoughtTogetherSectionProps) {
  const picks = values.boughtTogether;
  const full = picks.length >= BOUGHT_TOGETHER_LIMIT;
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [results, setResults] = useState<{ term: string; products: BoughtTogetherProduct[] }>({ term: "", products: [] });
  const boxRef = useRef<HTMLDivElement>(null);
  const term = query.trim();
  const showList = open && !full && term.length > 0;

  useDismiss(boxRef, showList, () => setOpen(false));

  useEffect(() => {
    if (!term) return;
    let cancelled = false;
    const timer = setTimeout(async () => {
      try {
        const { data = [] } = await ProductClient.searchProducts(term, BOUGHT_TOGETHER_SEARCH_RESULTS + BOUGHT_TOGETHER_LIMIT + 1);
        if (!cancelled) setResults({ term, products: data.map(toPick) });
      } catch {
        if (!cancelled) setResults({ term, products: [] });
      }
    }, SEARCH_DEBOUNCE_MS);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [term]);

  const options =
    results.term === term
      ? results.products.filter((item) => item.id !== productId && !picks.some((pick) => pick.id === item.id)).slice(0, BOUGHT_TOGETHER_SEARCH_RESULTS)
      : [];

  const move = (index: number, direction: -1 | 1) => {
    const next = [...picks];
    const [item] = next.splice(index, 1);
    next.splice(index + direction, 0, item);
    set({ boughtTogether: next });
  };

  const price = Number(values.price) || 0;
  const sale = Number(values.discountPrice) || 0;
  const sell = sale && sale < price ? sale : price;
  const total = sell + picks.reduce((sum, item) => sum + sellingPrice(item), 0);

  return (
    <FormCard
      title="Frequently bought together"
      description={`Shown under the buy box on the product page. Pick up to ${BOUGHT_TOGETHER_LIMIT} products.`}
      aside={
        <span className="text-[12.5px] whitespace-nowrap text-ink-3">
          {picks.length} of {BOUGHT_TOGETHER_LIMIT}
        </span>
      }
      className="overflow-visible"
    >
      <div className="flex flex-col gap-4">
        <div className={formStyles.field}>
          <label htmlFor="fbt-search" className={formStyles.label}>
            Add a product
          </label>
          <div ref={boxRef} className="relative">
            <div className={formStyles.inputGroup}>
              <span className={formStyles.groupAddon}>
                <Icon name="search" size={16} strokeWidth={1.8} />
              </span>
              <input
                id="fbt-search"
                autoComplete="off"
                role="combobox"
                aria-expanded={showList}
                aria-controls="fbt-results"
                placeholder={full ? "Remove one to add another" : "Search by product name or SKU"}
                value={query}
                disabled={full}
                onFocus={() => setOpen(true)}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setOpen(true);
                }}
                className={cn(formStyles.groupInput, "pl-0")}
              />
            </div>
            {showList && (
              <div id="fbt-results" role="listbox" className="absolute top-[calc(100%+6px)] right-0 left-0 z-46 max-h-80 animate-pop overflow-auto rounded-[14px] bg-surface p-1.5 shadow-pop">
                {results.term !== term ? (
                  <p className="p-3 text-[13px] text-ink-3">Searching…</p>
                ) : options.length === 0 ? (
                  <p className="p-3 text-[13px] text-ink-3">No products match “{term}”.</p>
                ) : (
                  options.map((item) => {
                    const soldOut = isSoldOut(item);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="option"
                        aria-selected="false"
                        disabled={soldOut}
                        onClick={() => {
                          set({ boughtTogether: [...picks, item] });
                          setQuery("");
                          setOpen(false);
                        }}
                        className="flex w-full items-center gap-3 rounded-[9px] px-2.5 py-2 text-left text-sm text-ink outline-none hover:bg-surface-2 focus-visible:bg-surface-2 disabled:cursor-not-allowed disabled:opacity-55"
                      >
                        <PickImage src={item.image} className="size-10" />
                        <span className="flex min-w-0 flex-1 flex-col">
                          <span className="truncate font-medium">{item.name}</span>
                          <span className="text-xs text-ink-3">
                            {item.sku}
                            {soldOut && " · Out of stock"}
                          </span>
                        </span>
                        <span className="font-semibold tabular-nums">{formatTaka(sellingPrice(item))}</span>
                      </button>
                    );
                  })
                )}
              </div>
            )}
          </div>
          <span className={formStyles.hint}>{full ? `All ${BOUGHT_TOGETHER_LIMIT} spots are used.` : "Out-of-stock products can’t be added."}</span>
          {errors.boughtTogetherIds && <span className={formStyles.error}>{errors.boughtTogetherIds}</span>}
        </div>

        {picks.length > 0 ? (
          <ol className="m-0 flex list-none flex-col rounded-xl border border-[#f1e4da] p-0">
            {picks.map((item, index) => {
              const stock = boughtTogetherStock(item);
              return (
                <li key={item.id} className={cn("flex items-center gap-3 px-3 py-2.5", index > 0 && "border-t border-[#f1e4da]")}>
                  <span className="w-3.5 text-center text-xs text-ink-3 tabular-nums">{index + 1}</span>
                  <PickImage src={item.image} className="size-11" />
                  <span className="flex min-w-0 flex-1 flex-col">
                    <span className="truncate text-sm font-medium text-ink">{item.name}</span>
                    <span className="text-xs text-ink-3">{item.sku}</span>
                  </span>
                  {stock && (
                    <Badge size="sm" variant={stock.variant}>
                      {stock.label}
                    </Badge>
                  )}
                  <span className="w-17.5 text-right text-sm font-semibold tabular-nums">{formatTaka(sellingPrice(item))}</span>
                  <span className="flex items-center gap-1">
                    <button type="button" aria-label={`Move ${item.name} up`} disabled={index === 0} onClick={() => move(index, -1)} className={squareButton}>
                      <Icon name="chevronUp" size={14} strokeWidth={1.8} className="size-3.5" />
                    </button>
                    <button type="button" aria-label={`Move ${item.name} down`} disabled={index === picks.length - 1} onClick={() => move(index, 1)} className={squareButton}>
                      <Icon name="chevronDown" size={14} strokeWidth={1.8} className="size-3.5" />
                    </button>
                    <button
                      type="button"
                      aria-label={`Remove ${item.name}`}
                      onClick={() => set({ boughtTogether: picks.filter((pick) => pick.id !== item.id) })}
                      className={cn(squareButton, "text-danger")}
                    >
                      <Icon name="close" size={14} strokeWidth={1.8} className="size-3.5" />
                    </button>
                  </span>
                </li>
              );
            })}
          </ol>
        ) : (
          <p className="m-0 rounded-xl border border-dashed border-[#e7dbd2] p-4.5 text-center text-[13px] text-ink-3">
            No products picked. {values.boughtTogetherAuto ? "Order history will fill this section." : "The section is hidden on the product page."}
          </p>
        )}

        <ToggleSwitch
          checked={values.boughtTogetherAuto}
          onChange={(boughtTogetherAuto) => set({ boughtTogetherAuto })}
          className="w-full justify-between"
          label={
            <span className="flex flex-col">
              <span className="font-medium text-ink">Fill empty spots automatically</span>
              <span className="text-xs text-ink-3">Uses products most often ordered with this one</span>
            </span>
          }
        />

        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#f8f6f4] px-4 py-3.5 text-[13px] text-ink-2">
          <span>
            Customer sees a total of <b className="font-semibold text-ink tabular-nums">{formatTaka(total)}</b> for{" "}
            {picks.length ? `this product + ${picks.length} ${picks.length === 1 ? "item" : "items"}` : "this product only"}
          </span>
          {previewSlug && (
            <Link href={storeProductPath(previewSlug)} target="_blank" className="font-medium text-brand-text hover:underline">
              Preview on store
            </Link>
          )}
        </div>
      </div>
    </FormCard>
  );
}
