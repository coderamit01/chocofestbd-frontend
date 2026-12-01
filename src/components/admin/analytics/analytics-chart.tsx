"use client";

import { useState } from "react";
import { formatCompact, formatCount, shortDate } from "@/lib/analytics";
import type { AnalyticsDailyPoint } from "@/types/analytics";
import { CardHeading, analyticsCardClass } from "./analytics-card";

type AnalyticsChartProps = {
  title: string;
  subtitle: string;
  series: string;
  points: AnalyticsDailyPoint[];
  format?: (value: number) => string;
  tickPrefix?: string;
};

const W = 720;
const H = 220;

/** Rounds the top of the scale up to a tidy hundred or thousand. */
const niceMax = (max: number) => {
  const unit = max > 2000 ? 1000 : 100;
  return Math.max(Math.ceil((max * 1.12) / unit) * unit, 3);
};

export function AnalyticsChart({ title, subtitle, series, points, format = formatCount, tickPrefix = "" }: AnalyticsChartProps) {
  const [hover, setHover] = useState<number | null>(null);
  const n = points.length;
  const top = niceMax(Math.max(0, ...points.flatMap((point) => [point.value, point.previous])));
  const x = (index: number) => (n <= 1 ? 0 : (index / (n - 1)) * W);
  const y = (value: number) => 219 - (value / top) * 218;
  const path = (key: "value" | "previous") =>
    points.map((point, index) => `${index ? "L" : "M"}${x(index).toFixed(1)} ${y(point[key]).toFixed(1)}`).join(" ");
  const line = path("value");
  const ticks = [top, (top * 2) / 3, top / 3, 0].map((value) => `${tickPrefix}${formatCompact(value)}`);

  // About five evenly spaced dates under the chart, always ending on the last day
  const step = Math.max(1, Math.round((n - 1) / 4));
  const labels = points.filter((_, index) => index % step === 0 || index === n - 1).map((point) => shortDate(point.date));

  const active = hover !== null && hover < n ? hover : null;
  const share = active === null || n <= 1 ? 0 : active / (n - 1);

  return (
    <section className={`${analyticsCardClass} gap-4 px-5.5 py-5 max-[900px]:p-4.5`}>
      <CardHeading
        title={title}
        subtitle={subtitle}
        size="lg"
        action={
          <div className="flex gap-4 text-[12.5px] text-ink-2">
            <span className="inline-flex items-center gap-1.5">
              <i className="h-[3px] w-3.5 rounded-[2px] bg-brand" />
              {series}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <i className="h-[3px] w-3.5 rounded-[2px] bg-[repeating-linear-gradient(90deg,#c9bcb3_0_4px,transparent_4px_7px)]" />
              Previous period
            </span>
          </div>
        }
      />
      <div className="flex gap-2.5" onMouseLeave={() => setHover(null)}>
        <div className="-mt-1.5 flex h-[220px] min-w-9 flex-col justify-between text-right text-[11px] text-[#a3958e] tabular-nums">
          {ticks.map((tick, index) => (
            <span key={index}>{tick}</span>
          ))}
        </div>
        <div className="relative min-w-0 flex-1">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            preserveAspectRatio="none"
            className="block h-[220px] w-full overflow-visible"
            role="img"
            aria-label={`${title}, compared with the previous period`}
          >
            <defs>
              <linearGradient id="analytics-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#ee5615" stopOpacity=".18" />
                <stop offset="1" stopColor="#ee5615" stopOpacity="0" />
              </linearGradient>
            </defs>
            {[1, 73, 146].map((lineY) => (
              <line key={lineY} x1="0" y1={lineY} x2={W} y2={lineY} stroke="#f1ebe6" vectorEffect="non-scaling-stroke" />
            ))}
            <line x1="0" y1="219" x2={W} y2="219" stroke="#e4dad2" vectorEffect="non-scaling-stroke" />
            {n > 0 && <path d={`${line} L${W} 219 L0 219 Z`} fill="url(#analytics-fill)" />}
            <path d={path("previous")} fill="none" stroke="#c9bcb3" strokeWidth="2" strokeDasharray="5 5" vectorEffect="non-scaling-stroke" />
            <path d={line} fill="none" stroke="#ee5615" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
            {active !== null && (
              <line
                x1={x(active)}
                y1="0"
                x2={x(active)}
                y2={H}
                stroke="#3d1104"
                strokeOpacity=".25"
                strokeDasharray="3 3"
                vectorEffect="non-scaling-stroke"
              />
            )}
          </svg>
          <div className="absolute inset-x-0 top-0 flex h-[220px]">
            {points.map((point, index) => (
              <span key={point.date} className="h-full flex-1 cursor-crosshair" onMouseEnter={() => setHover(index)} />
            ))}
          </div>
          {active !== null && (
            <>
              <div
                className="pointer-events-none absolute top-2 z-3 flex flex-col gap-0.5 rounded-[12px] bg-ink px-3 py-2.5 whitespace-nowrap text-white shadow-[0_8px_20px_rgba(34,21,16,.25)]"
                style={share > 0.6 ? { right: `${100 - share * 100 + 2}%` } : { left: `${share * 100 + 2}%` }}
              >
                <span className="text-xs text-[#d8cbc3]">{shortDate(points[active]!.date)}</span>
                <b className="font-heading text-base leading-[1.2] font-bold tabular-nums">{format(points[active]!.value)}</b>
                <span className="text-xs text-[#d8cbc3]">Previous: {format(points[active]!.previous)}</span>
              </div>
              <span
                className="pointer-events-none absolute -mt-[5px] -ml-[5px] size-2.5 rounded-full bg-brand shadow-[0_0_0_3px_#fff,0_0_0_4px_rgba(238,86,21,.3)]"
                style={{ left: `${share * 100}%`, top: `${(y(points[active]!.value) / H) * 100}%` }}
              />
            </>
          )}
          <div className="mt-2 flex justify-between text-[11px] text-[#a3958e]">
            {labels.map((label, index) => (
              <span key={index}>{label}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
