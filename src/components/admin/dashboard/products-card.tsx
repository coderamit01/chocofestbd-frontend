"use client";
/* eslint-disable @next/next/no-img-element */

import { useState } from "react";
import { SegmentedControl } from "@/components/shared/segmented-control";
import { PRODUCT_TINTS } from "@/config/dashboard";
import { monogram } from "@/lib/monogram";
import { formatTaka } from "@/lib/utils";
import type { DashboardOverview } from "@/types/dashboard";
import { DashCard } from "./dashboard-cards";

type View = "top" | "slow";

const VIEWS: { value: View; label: string }[] = [
  { value: "top", label: "Top" },
  { value: "slow", label: "Slow" },
];

type Row = {
  id: string;
  name: string;
  image: string | null;
  sub: string;
  value: number;
};

export function ProductsCard({ top, slow }: { top: DashboardOverview["topProducts"]; slow: DashboardOverview["inventory"]["slowMovers"] }) {
  const [view, setView] = useState<View>("top");
  const rows: Row[] =
    view === "top"
      ? top.map((product) => ({
          ...product,
          sub: `${product.units.toLocaleString("en-IN")} sold`,
          value: product.revenue,
        }))
      : slow.map((product) => ({
          ...product,
          sub: `No sale in ${product.daysWithoutSale} days`,
        }));

  return (
    <DashCard
      id="tp"
      title={view === "top" ? "Top products" : "Slow movers"}
      action={<SegmentedControl options={VIEWS} value={view} onChange={setView} ariaLabel="Product list" />}
    >
      <div className="flex flex-col gap-4">
        {rows.length === 0 && (
          <p className="py-6 text-center text-[12.5px] text-ink-3">
            {view === "top" ? "No delivered sales in this period yet." : "Every active product has sold in the last 30 days."}
          </p>
        )}
        {rows.map((row, index) => {
          const [background, color] = PRODUCT_TINTS[index % PRODUCT_TINTS.length];
          return (
            <div key={row.id} className="flex items-center gap-3">
              <span
                className="flex size-11 flex-none items-center justify-center overflow-hidden rounded-[10px] bg-surface-2 font-heading text-[13px] leading-none font-bold"
                style={row.image ? undefined : { background, color }}
              >
                {row.image ? <img src={row.image} alt="" className="size-full object-cover" /> : monogram(row.name)}
              </span>
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="truncate text-sm font-medium">{row.name}</span>
                <span className="text-xs text-ink-3">{row.sub}</span>
              </span>
              <span className="text-sm font-semibold tabular-nums">{formatTaka(row.value)}</span>
            </div>
          );
        })}
      </div>
    </DashCard>
  );
}
