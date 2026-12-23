import { PAYMENT_METHODS } from "@/config/orders";
import { BD_MAP_LABELS, BD_MAP_PATH, BD_MAP_VIEWBOX, DISTRICT_PINS } from "@/config/bd-map";
import { CATEGORY_SWATCHES } from "@/config/dashboard";
import { cn, formatTaka } from "@/lib/utils";
import type { DashboardOverview } from "@/types/dashboard";
import { DashCard } from "./dashboard-cards";

const count = (value: number) => Math.round(value).toLocaleString("en-IN");

const pct = (part: number, whole: number) => `${whole ? Math.round((part / whole) * 100) : 0}%`;

const Note = ({ children }: { children: React.ReactNode }) => <span className="text-xs text-ink-3">{children}</span>;

const Empty = ({ children }: { children: React.ReactNode }) => <p className="py-6 text-center text-[12.5px] text-ink-3">{children}</p>;

export function PaymentMethodsCard({ methods }: { methods: DashboardOverview["paymentMethods"] }) {
  const total = methods.reduce((sum, row) => sum + row.orders, 0);

  return (
    <DashCard id="pm" title="Payment methods" action={<Note>{count(total)} orders</Note>}>
      {methods.length === 0 ? (
        <Empty>No orders in this period.</Empty>
      ) : (
        <div role="list" className="flex flex-col gap-1.5">
          {methods.map((row) => (
            <div
              key={row.method}
              role="listitem"
              className="relative flex h-[38px] items-center gap-2.5 overflow-hidden rounded-lg bg-surface-2 px-3 text-[13.5px] text-ink"
            >
              <i aria-hidden="true" className="absolute inset-y-0 left-0 bg-brand-200" style={{ width: `${row.share}%` }} />
              <span className="relative min-w-0 flex-1 whitespace-nowrap">{PAYMENT_METHODS[row.method].label}</span>
              <span className="relative text-[12.5px] whitespace-nowrap text-ink-3 tabular-nums">{count(row.orders)} orders</span>
              <b className="relative w-[38px] text-right font-semibold tabular-nums">{Math.round(row.share)}%</b>
            </div>
          ))}
        </div>
      )}
    </DashCard>
  );
}

export function TopCategoriesCard({ categories }: { categories: DashboardOverview["topCategories"] }) {
  const total = categories.reduce((sum, row) => sum + row.revenue, 0);

  return (
    <DashCard id="tc" title="Top categories" action={<Note>share of revenue</Note>} className="flex flex-col">
      {categories.length === 0 ? (
        <Empty>No sales in this period.</Empty>
      ) : (
        <div role="list" className="flex flex-1 flex-col">
          {categories.map((row, index) => (
            <div
              key={row.name}
              role="listitem"
              className="flex min-h-[42px] min-w-0 flex-1 items-center gap-2.5 border-t border-line text-[13.5px] text-ink first:border-t-0"
            >
              <i
                aria-hidden="true"
                className="size-2.5 flex-none rounded-[3px]"
                style={{
                  background: row.name === "Others" ? CATEGORY_SWATCHES.others : CATEGORY_SWATCHES.list[index % CATEGORY_SWATCHES.list.length],
                }}
              />
              <span className="flex min-w-0 flex-1 items-center justify-between gap-2.5">
                <span className="truncate">{row.name}</span>
                <small className="text-[12.5px] text-ink-3 tabular-nums">{formatTaka(row.revenue)}</small>
              </span>
              <b className="w-[38px] text-right font-semibold tabular-nums">{pct(row.revenue, total)}</b>
            </div>
          ))}
        </div>
      )}
    </DashCard>
  );
}

export function DistrictsCard({ districts }: { districts: DashboardOverview["districts"] }) {
  const total = districts.reduce((sum, row) => sum + row.orders, 0);
  const pins = districts.filter((row) => DISTRICT_PINS[row.district]);
  const top = pins[0]?.orders ?? 1;

  return (
    <DashCard id="dt" title="Orders by district" action={<Note>{count(total)} orders</Note>}>
      {districts.length === 0 ? (
        <Empty>No orders in this period.</Empty>
      ) : (
        <div className="grid grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] items-center gap-3.5">
          <svg
            viewBox={BD_MAP_VIEWBOX}
            role="img"
            aria-label="Map of Bangladesh showing where orders come from"
            className="block h-auto max-h-[258px] w-full"
          >
            <path
              d={BD_MAP_PATH}
              className="fill-[#f6ebe3] stroke-[#e3cdbf] dark:fill-surface-3 dark:stroke-line-2"
              strokeWidth={0.8}
              strokeLinejoin="round"
            />
            {pins.map((row, index) => {
              const [x, y] = DISTRICT_PINS[row.district];
              return (
                <circle
                  key={row.district}
                  cx={x}
                  cy={y}
                  r={Math.max(3, 9 * Math.sqrt(row.orders / top)).toFixed(1)}
                  fill={index ? "#7a3a1d" : "#ee5615"}
                  stroke="#fff"
                  strokeWidth={1.4}
                >
                  <title>{`${row.district}: ${count(row.orders)} orders`}</title>
                </circle>
              );
            })}
            {BD_MAP_LABELS.map((label) => (
              <text
                key={label.name}
                x={label.x}
                y={label.y}
                textAnchor={label.anchor}
                className="fill-choco font-sans text-[9.5px] font-medium dark:fill-ink-2"
              >
                {label.name}
              </text>
            ))}
          </svg>
          <div role="list">
            {districts.map((row, index) => (
              <div
                key={row.district}
                role="listitem"
                className={cn(
                  "flex items-baseline justify-between gap-2 border-t border-line py-2.5 text-[13px] text-ink-2 first:border-t-0",
                  index === 0 && "font-medium text-ink"
                )}
              >
                <span>{row.district}</span>
                <b className={cn("font-semibold text-ink tabular-nums", index === 0 && "text-brand-text")}>{count(row.orders)}</b>
              </div>
            ))}
          </div>
        </div>
      )}
    </DashCard>
  );
}
