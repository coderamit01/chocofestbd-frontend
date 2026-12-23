import type { ReactNode } from "react";
import Link from "next/link";
import { INTEGRATIONS_SETTINGS_PATH } from "@/config/analytics";
import { CUSTOMERS_PATH } from "@/config/customers";
import { isBangla } from "@/lib/order-display";
import { cn, formatTaka } from "@/lib/utils";
import type { DashboardOverview, DashboardSummary, StoreTraffic } from "@/types/dashboard";
import { DashCard, OpenLink } from "./dashboard-cards";
import { MiniStats } from "./delivery-card";

const count = (value: number) => Math.round(value).toLocaleString("en-IN");

const Note = ({ children }: { children: ReactNode }) => <span className="text-xs text-ink-3">{children}</span>;

function KvRow({ label, value, total }: { label: ReactNode; value: string; total?: boolean }) {
  return (
    <div
      className={cn(
        "flex justify-between gap-3 border-t border-line py-[9px] text-sm first:border-t-0",
        total && "mt-0.5 border-line-2 pt-3 first:border-t"
      )}
    >
      <span className={cn("text-ink-2", total && "font-semibold text-ink")}>{label}</span>
      <b className={cn("font-medium text-ink tabular-nums", total && "font-semibold")}>{value}</b>
    </div>
  );
}

export function ProfitBreakdownCard({ summary }: { summary: DashboardSummary }) {
  const sales = summary.productSales.value;
  const net = summary.netProfit.value;

  return (
    <DashCard id="pb" title="Profit breakdown" action={<Note>delivered orders</Note>}>
      <div className="flex flex-col gap-3">
        <div className="flex flex-col">
          <KvRow label="Product sales" value={formatTaka(sales)} />
          <KvRow label="Product cost" value={`− ${formatTaka(summary.productCost.value)}`} />
          <KvRow label="Net profit" value={formatTaka(net)} total />
        </div>
        <p className="text-xs text-ink-3">
          Profit per unit × quantity sold. Margin {sales ? Math.round((net / sales) * 100) : 0}%. Only delivered orders and products with a cost price
          are counted.
        </p>
      </div>
    </DashCard>
  );
}

export function CustomersCard({ customers }: { customers: DashboardOverview["customers"] }) {
  return (
    <DashCard id="cu" title="Customers" action={<OpenLink href={CUSTOMERS_PATH} label="Open customers" />}>
      <div className="flex flex-col gap-4">
        <MiniStats
          items={[
            { label: "New", value: count(customers.new) },
            { label: "Returning", value: count(customers.returning) },
            {
              label: "Repeat rate",
              value: `${Math.round(customers.repeatRate)}%`,
            },
          ]}
        />
        <div className="flex flex-col gap-1">
          <span className="text-[12.5px] text-ink-3">Top customers</span>
          {customers.top.length === 0 ? (
            <p className="py-4 text-center text-[12.5px] text-ink-3">No delivered orders in this period.</p>
          ) : (
            <div className="flex flex-col">
              {customers.top.map((customer) => (
                <KvRow
                  key={customer.phone}
                  label={
                    <>
                      <span className={cn(isBangla(customer.name) && "font-bengali")}>{customer.name}</span>{" "}
                      <span className="text-xs text-ink-3">
                        · {customer.orders} {customer.orders === 1 ? "order" : "orders"}
                      </span>
                    </>
                  }
                  value={formatTaka(customer.spent)}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </DashCard>
  );
}

function FunnelRow({ label, value, base }: { label: string; value: number | null; base: number }) {
  const share = value !== null && base ? (value / base) * 100 : 0;

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex justify-between text-[13.5px]">
        <span className="text-ink-2">{label}</span>
        <b className="font-medium tabular-nums">
          {value === null ? "—" : count(value)}{" "}
          {value !== null && value !== base && <span className="text-xs text-ink-3">{Math.round(share * 10) / 10}%</span>}
        </b>
      </div>
      <div className="h-2.5 overflow-hidden rounded-md bg-line">
        <i
          className="block h-full rounded-md bg-brand"
          style={{
            width: `${value === null ? 0 : Math.max(2, Math.min(100, share)).toFixed(1)}%`,
          }}
        />
      </div>
    </div>
  );
}

function TrafficMessage({ children }: { children: ReactNode }) {
  return <p className="rounded-xl bg-surface-2 px-4 py-5 text-center text-[12.5px] leading-relaxed text-ink-3">{children}</p>;
}

export function StoreTrafficCard({ traffic, orders, sources }: { traffic: StoreTraffic; orders: number; sources: DashboardOverview["sources"] }) {
  return (
    <DashCard id="fu" title="Store traffic" action={<Note>Google Analytics</Note>}>
      <div className="flex flex-col gap-4">
        {!traffic.connected && (
          <TrafficMessage>
            Connect Google Analytics in{" "}
            <Link href={INTEGRATIONS_SETTINGS_PATH} className="font-medium text-brand-text hover:underline">
              Settings › Integrations
            </Link>{" "}
            to see sessions and the shopping funnel.
          </TrafficMessage>
        )}
        {traffic.connected && "error" in traffic && <TrafficMessage>{traffic.error}</TrafficMessage>}
        {traffic.connected && "sessions" in traffic && (
          <div className="flex flex-col gap-3">
            <FunnelRow label="Sessions" value={traffic.sessions} base={traffic.sessions} />
            <FunnelRow label="Viewed a product" value={traffic.viewedProduct} base={traffic.sessions} />
            <FunnelRow label="Added to cart" value={traffic.addedToCart} base={traffic.sessions} />
            <FunnelRow label="Started checkout" value={traffic.startedCheckout} base={traffic.sessions} />
            <FunnelRow label="Placed order" value={orders} base={traffic.sessions} />
          </div>
        )}
        <div className="flex flex-col gap-1.5">
          <span className="text-[12.5px] text-ink-3">Orders by source</span>
          {sources.length === 0 ? (
            <span className="text-[12.5px] text-ink-3">No orders in this period.</span>
          ) : (
            <div className="flex flex-wrap gap-x-3.5 gap-y-1.5 text-[12.5px] text-ink-2">
              {sources.map((source) => (
                <span key={source.name}>
                  {source.name} <b className="font-medium text-ink">{Math.round(source.share)}%</b>
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </DashCard>
  );
}
