import { cn, formatTaka } from "@/lib/utils";
import type { OrderGroup, OrderSummary } from "@/types/order";

const orderCount = (count: number) => `${count.toLocaleString("en-IN")} ${count === 1 ? "order" : "orders"}`;

const buildCards = (summary: OrderSummary): { group: OrderGroup; label: string; value: string; note: string }[] => [
  { group: "today", label: "Orders today", value: summary.today.orders.toLocaleString("en-IN"), note: `${formatTaka(summary.today.sales)} in sales` },
  {
    group: "confirm",
    label: "To confirm",
    value: summary.confirm.orders.toLocaleString("en-IN"),
    note: `${formatTaka(summary.confirm.value)} waiting`,
  },
  { group: "ship", label: "To pack & ship", value: summary.ship.orders.toLocaleString("en-IN"), note: `${summary.ship.packed} already packed` },
  {
    group: "courier",
    label: "With courier",
    value: summary.courier.orders.toLocaleString("en-IN"),
    note: `${formatTaka(summary.courier.value)} in parcels`,
  },
  { group: "unpaid", label: "Still to collect", value: formatTaka(summary.unpaid.value), note: `${orderCount(summary.unpaid.orders)} unpaid` },
  { group: "lost", label: "Cancel / return", value: summary.lost.orders.toLocaleString("en-IN"), note: `${summary.lost.share}% of orders` },
];

const GRID = "grid grid-cols-6 gap-4 max-[1100px]:grid-cols-3 max-[1100px]:gap-3 max-[600px]:grid-cols-2 max-[600px]:gap-2.5";

const CARD = "flex min-w-0 flex-col items-start gap-[9px] rounded-2xl border border-transparent bg-card p-[18px] text-left max-[600px]:p-3.5";

export function OrderSummaryCards({ summary, active, onPick }: { summary: OrderSummary; active?: OrderGroup; onPick: (group: OrderGroup) => void }) {
  return (
    <section aria-label="Order summary, click a card to filter the list" className={GRID}>
      {buildCards(summary).map((card) => {
        const on = active === card.group;
        return (
          <button
            key={card.group}
            type="button"
            aria-pressed={on}
            onClick={() => onPick(card.group)}
            className={cn(
              CARD,
              "cursor-pointer text-[13.5px] leading-[1.3] text-ink transition-colors hover:border-[#e3cdbf] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-brand/40 dark:hover:border-line-2",
              on && "border-brand bg-brand-50 hover:border-brand dark:hover:border-brand"
            )}
          >
            <span className="text-ink-2">{card.label}</span>
            <b className="font-heading text-[26px] leading-[1.1] font-semibold tracking-[-0.02em] whitespace-nowrap tabular-nums max-[600px]:text-[22px]">
              {card.value}
            </b>
            <small className="text-xs text-ink-3">{card.note}</small>
          </button>
        );
      })}
    </section>
  );
}

export function OrderSummaryCardsSkeleton() {
  return (
    <section aria-busy="true" className={GRID}>
      {Array.from({ length: 6 }, (_, index) => (
        <div key={index} className={CARD}>
          <span className="h-4 w-24 rounded-[6px] skel" />
          <span className="h-[29px] w-16 rounded-[6px] skel" />
          <span className="h-3 w-28 rounded-[6px] skel" />
        </div>
      ))}
    </section>
  );
}
