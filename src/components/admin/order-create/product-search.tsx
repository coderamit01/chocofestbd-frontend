"use client";

import { useRef, useState } from "react";
import { toast } from "sonner";
import { MonoThumb } from "@/components/shared/mono-thumb";
import { SearchInput } from "@/components/shared/search-input";
import { PRODUCT_RESULT_LIMIT } from "@/config/new-order";
import { useDismiss } from "@/hooks/use-dismiss";
import type { NewOrder } from "@/hooks/use-new-order";
import { maxQuantity, stockLabel } from "@/lib/new-order";
import { cn, formatTaka } from "@/lib/utils";
import type { OrderProductOption } from "@/types/order";

export function ProductSearch({ order: { options, form, setQuantity } }: { order: NewOrder }) {
  const ref = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);
  const term = query.trim().toLowerCase();
  const open = focused && !!term;
  useDismiss(ref, open, () => setFocused(false));

  const results = term ? options.products.filter((product) => `${product.name} ${product.sku}`.toLowerCase().includes(term)).slice(0, PRODUCT_RESULT_LIMIT) : [];
  const quantityOf = (product: OrderProductOption) => form.lines.find((line) => line.productId === product.id)?.quantity ?? 0;

  const add = (product: OrderProductOption) => {
    const quantity = quantityOf(product);
    const limit = maxQuantity(product);
    if (quantity >= limit) {
      toast.error(product.stock === limit ? `Only ${limit} in stock` : `${limit} is the most per order`, { description: product.name });
      return;
    }
    setQuantity(product.id, quantity + 1);
    setQuery("");
    toast.success("Added", { description: product.name });
  };

  return (
    <div ref={ref} className="relative">
      <SearchInput
        label="Search products to add"
        placeholder="Search a product by name or SKU to add it"
        role="combobox"
        aria-expanded={open}
        aria-controls="order-product-results"
        autoComplete="off"
        value={query}
        onFocus={() => setFocused(true)}
        onChange={(event) => {
          setQuery(event.target.value);
          setFocused(true);
        }}
        onKeyDown={(event) => {
          const first = results.find((product) => product.available);
          if (event.key === "Enter" && first) add(first);
        }}
        className="h-12"
      />
      {open && (
        <div
          id="order-product-results"
          role="listbox"
          aria-label="Products"
          className="absolute inset-x-0 top-[calc(100%+6px)] z-30 max-h-90 overflow-auto rounded-[14px] bg-white p-1.5 shadow-[0_12px_32px_rgb(34_21_16/14%),0_0_0_1px_#efe6df]"
        >
          {results.map((product) => {
            const quantity = quantityOf(product);
            return (
              <button
                key={product.id}
                type="button"
                role="option"
                aria-selected={quantity > 0}
                disabled={!product.available}
                onClick={() => add(product)}
                className="flex w-full cursor-pointer items-center gap-3 rounded-[10px] px-2.5 py-2 text-left text-[13.5px] leading-[1.3] text-ink outline-none hover:bg-[#fff5ef] focus-visible:bg-[#fff5ef] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <MonoThumb item={product} className="size-10 rounded-[8px] bg-surface-3 text-xs" />
                <span className="min-w-0 flex-1">
                  <b className="block font-medium">{product.name}</b>
                  <small className="block text-xs text-[#8a7f79]">
                    SKU {product.sku} · {stockLabel(product)}
                  </small>
                </span>
                <span className="font-semibold tabular-nums">{formatTaka(product.price)}</span>
                <span
                  className={cn(
                    "h-7.5 flex-none rounded-[15px] px-3 text-[12.5px] leading-7.5 font-semibold max-[480px]:hidden",
                    quantity > 0 ? "bg-[#e3f4ea] text-success" : "bg-brand text-white"
                  )}
                >
                  {!product.available ? "Out of stock" : quantity > 0 ? `Added · ${quantity}` : "Add"}
                </span>
              </button>
            );
          })}
          {!results.length && <p className="m-0 px-4 py-3.5 text-[12.5px] text-ink-3">No products match “{query.trim()}”.</p>}
        </div>
      )}
    </div>
  );
}
