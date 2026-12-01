"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { Icon } from "@/components/shared/icon";
import { SegmentedControl } from "@/components/shared/segmented-control";
import { Button, buttonVariants } from "@/components/ui/button";
import { ANALYTICS_DEFAULT_RANGE, ANALYTICS_RANGES, ANALYTICS_TABS, INTEGRATIONS_SETTINGS_PATH } from "@/config/analytics";
import { ApiError } from "@/lib/api-client";
import { syncedLabel } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import { AnalyticsClient } from "@/services/analytics.client";
import type { AnalyticsRange, AnalyticsReport, AnalyticsSource } from "@/types/analytics";
import { AnalyticsSkeleton } from "./analytics-skeleton";
import { MetaAnalytics } from "./meta-analytics";
import { SearchAnalytics } from "./search-analytics";
import { WebAnalytics } from "./web-analytics";

type Loaded = { status: "ready"; data: AnalyticsReport[AnalyticsSource] } | { status: "error"; message: string; notConnected: boolean };

const keyOf = (source: AnalyticsSource, range: AnalyticsRange) => `${source}:${range}`;

async function fetchReport(source: AnalyticsSource, range: AnalyticsRange, refresh = false): Promise<Loaded> {
  try {
    const { data } = await AnalyticsClient.get(source, range, refresh);
    return { status: "ready", data: data! };
  } catch (error) {
    return {
      status: "error",
      message: error instanceof ApiError ? error.message : "Couldn’t load analytics. Please try again.",
      // 409: the source isn't set up in Settings › Integrations
      notConnected: error instanceof ApiError && error.status === 409,
    };
  }
}

export function AnalyticsView({ initialTab }: { initialTab: AnalyticsSource }) {
  const [tab, setTab] = useState(initialTab);
  const [range, setRange] = useState<AnalyticsRange>(ANALYTICS_DEFAULT_RANGE);
  const [reports, setReports] = useState<Record<string, Loaded>>({});
  const [syncing, setSyncing] = useState(false);
  const [now, setNow] = useState(() => Date.now());
  const current = reports[keyOf(tab, range)];

  const store = useCallback((source: AnalyticsSource, days: AnalyticsRange, loaded: Loaded) => {
    setReports((all) => ({ ...all, [keyOf(source, days)]: loaded }));
    setNow(Date.now());
    return loaded.status === "ready";
  }, []);

  const load = useCallback(
    (source: AnalyticsSource, days: AnalyticsRange, refresh = false) => fetchReport(source, days, refresh).then((loaded) => store(source, days, loaded)),
    [store]
  );

  useEffect(() => {
    if (reports[keyOf(tab, range)]) return;
    let cancelled = false;
    fetchReport(tab, range).then((loaded) => !cancelled && store(tab, range, loaded));
    return () => {
      cancelled = true;
    };
  }, [tab, range, reports, store]);

  // Keeps "Synced 12 min ago" current
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 60_000);
    return () => clearInterval(timer);
  }, []);

  const selectTab = (next: AnalyticsSource) => {
    setTab(next);
    const url = new URL(window.location.href);
    if (next === "web") url.searchParams.delete("tab");
    else url.searchParams.set("tab", next);
    window.history.replaceState(null, "", url);
  };

  const syncNow = async () => {
    setSyncing(true);
    const ok = await load(tab, range, true);
    setSyncing(false);
    const label = ANALYTICS_TABS.find((item) => item.value === tab)?.label;
    if (ok) toast.success("Data refreshed", { description: `${label} is up to date` });
    else toast.error("Couldn’t refresh", { description: "Check the connection in Settings › Integrations." });
  };

  return (
    <div className="flex flex-col gap-5">
      <section className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-card px-3.5 py-3">
        <div role="tablist" aria-label="Analytics source" className="inline-flex max-w-full gap-1 overflow-x-auto rounded-[12px] bg-surface-2 p-1 scrollbar-none">
          {ANALYTICS_TABS.map((item) => {
            const active = tab === item.value;
            return (
              <button
                key={item.value}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => selectTab(item.value)}
                className={cn(
                  "inline-flex h-8 items-center gap-2 rounded-[9px] px-3.5 text-[13px] leading-none font-medium whitespace-nowrap",
                  active ? "bg-surface text-ink shadow-seg" : "text-ink-2 hover:text-ink"
                )}
              >
                <span className="size-2 rounded-full" style={{ background: item.dot }} />
                {item.label}
              </button>
            );
          })}
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <SegmentedControl
            ariaLabel="Date range"
            options={ANALYTICS_RANGES}
            value={`${range}`}
            onChange={(value) => setRange(Number(value) as AnalyticsRange)}
          />
          {current?.status === "ready" && (
            <span className="inline-flex items-center gap-2 text-[12.5px] text-[#8a7f79]">
              <i className="size-2 rounded-full bg-[#1f8a4c] shadow-[0_0_0_3px_#e3f4ea]" />
              {syncedLabel(current.data.syncedAt, now)}
            </span>
          )}
          <Button variant="soft" onClick={syncNow} aria-busy={syncing || undefined}>
            <Icon name="refresh" size={16} strokeWidth={1.8} className={cn(syncing && "animate-spin")} />
            {syncing ? "Syncing…" : "Sync now"}
          </Button>
        </div>
      </section>

      {!current ? (
        <AnalyticsSkeleton />
      ) : current.status === "error" ? (
        <section className="flex flex-col items-center gap-3 rounded-xl bg-card px-6 py-16 text-center">
          <span
            className={cn(
              "flex size-12 items-center justify-center rounded-xl",
              current.notConnected ? "bg-brand-50 text-brand" : "bg-danger-soft text-danger"
            )}
          >
            <Icon name={current.notConnected ? "link" : "alert"} size={22} strokeWidth={1.8} />
          </span>
          <p className="font-medium text-ink">{current.notConnected ? "Not connected yet" : "Couldn’t load analytics"}</p>
          <p className="max-w-md text-caption text-ink-3">{current.message}</p>
          <div className="mt-1 flex flex-wrap justify-center gap-2">
            {!current.notConnected && (
              <Button variant="soft" size="sm" onClick={() => load(tab, range)}>
                Try again
              </Button>
            )}
            <Link href={INTEGRATIONS_SETTINGS_PATH} className={buttonVariants({ variant: current.notConnected ? "default" : "outline", size: "sm" })}>
              Open integrations
            </Link>
          </div>
        </section>
      ) : tab === "web" ? (
        <WebAnalytics data={current.data as AnalyticsReport["web"]} range={range} />
      ) : tab === "search" ? (
        <SearchAnalytics data={current.data as AnalyticsReport["search"]} range={range} />
      ) : (
        <MetaAnalytics data={current.data as AnalyticsReport["meta"]} range={range} />
      )}
    </div>
  );
}
