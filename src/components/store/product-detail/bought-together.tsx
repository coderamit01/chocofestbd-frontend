"use client";

import { useState } from "react";
import { toast } from "sonner";
import { cn } from "cn";
import { StoreButton } from "@/components/store/ui/store-button";
import { BOUGHT_TOGETHER_COPY } from "@/config/store-product-detail";
import { cartActions } from "@/hooks/use-store-cart";
import { formatTaka } from "@/lib/utils";
import type { ProductListItem, ProductSummary } from "@/types/store-product";
import { BoughtTogetherItem } from "./bought-together-item";

type BoughtTogetherProps = {
  product: ProductSummary;
  brand: string | null;
  items: ProductListItem[];
};

const itemsLabel = (count: number) => (count === 1 ? "this item" : `${count} items`);

export function BoughtTogether({ product, brand, items }: BoughtTogetherProps) {
  const [skipped, setSkipped] = useState<string[]>([]);
  const [added, setAdded] = useState(false);

  const picked = items.filter((item) => !skipped.includes(item.id));
  const lines = [product, ...picked];
  const total = lines.reduce((sum, line) => sum + line.price, 0);
  const regular = lines.reduce((sum, line) => sum + (line.oldPrice ?? line.price), 0);

  const toggle = (id: string) => {
    setSkipped((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]));
    setAdded(false);
  };

  const addAll = () => {
    const count = lines.filter((line) => cartActions.add(line)).length;
    if (!count) return;
    setAdded(true);
    toast.success("Added to cart", { description: `${count} ${count === 1 ? "item" : "items"} · ${formatTaka(total)}` });
  };

  return (
    <section
      aria-labelledby="fbt-title"
      className="mt-7 rounded-3xl border border-[#f0ebe6] bg-white px-[26px] py-6 max-[900px]:mt-[22px] max-[900px]:rounded-[20px] max-[900px]:px-4 max-[900px]:py-[18px]"
    >
      <h2 id="fbt-title" className="m-0 mb-1 font-heading text-[22px] leading-[1.2] font-bold text-[#221510] max-[900px]:text-[19px]">
        {BOUGHT_TOGETHER_COPY.title}
      </h2>
      <p className="m-0 mb-[18px] font-sans text-[13.5px] leading-[1.4] text-[#8a7a72] max-[900px]:mb-3.5">{BOUGHT_TOGETHER_COPY.description}</p>
      <div className="flex items-stretch gap-6 max-[900px]:flex-col max-[900px]:gap-3.5">
        <div className="grid min-w-0 flex-1 grid-cols-4 items-stretch gap-7 max-[900px]:grid-cols-1 max-[900px]:gap-2">
          <BoughtTogetherItem product={product} subtitle={brand} checked locked first onToggle={() => undefined} />
          {items.map((item) => (
            <BoughtTogetherItem
              key={item.id}
              product={item}
              subtitle={item.brand?.name ?? null}
              checked={!skipped.includes(item.id)}
              locked={false}
              first={false}
              onToggle={() => toggle(item.id)}
            />
          ))}
        </div>
        <div className="flex w-[250px] flex-none flex-col justify-center gap-2.5 rounded-2xl bg-[#faf6f2] px-5 py-[18px] max-[900px]:w-full">
          <span className="font-sans text-[13px] leading-[1.3] text-[#5f5450]">Total for {itemsLabel(lines.length)}</span>
          <div>
            <b className="font-heading text-[26px] leading-none font-bold text-[#221510]">{formatTaka(total)}</b>
            {regular > total && <s className="ml-1.5 font-sans text-[13px] leading-none text-[#a89c95]">{formatTaka(regular)}</s>}
          </div>
          <StoreButton onClick={addAll} block className={cn(added && "bg-choco bg-none shadow-none")}>
            {added ? "✓ Added to cart" : lines.length === 1 ? "Add this item to cart" : `Add all ${lines.length} to cart`}
          </StoreButton>
          <span className="font-sans text-xs leading-[1.35] text-[#8a7a72]">{BOUGHT_TOGETHER_COPY.note}</span>
        </div>
      </div>
    </section>
  );
}
