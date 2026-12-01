import type { KpiFormat } from "@/config/analytics";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export const formatCount = (value: number) => Math.round(value).toLocaleString("en-IN");

export const formatPercent = (ratio: number, digits = 1) => `${(ratio * 100).toFixed(digits)}%`;

export const formatMoney = (value: number, currency: string) =>
  currency === "BDT" ? `৳${formatCount(value)}` : new Intl.NumberFormat("en-US", { style: "currency", currency, maximumFractionDigits: 0 }).format(value);

export const formatCompact = (value: number) =>
  value >= 1000 ? `${(value / 1000).toFixed(value % 1000 ? 1 : 0).replace(/\.0$/, "")}k` : formatCount(value);

export const formatKpi = (value: number, format: KpiFormat, currency = "BDT") => {
  if (format === "percent") return formatPercent(value, 2);
  if (format === "money") return formatMoney(value, currency);
  if (format === "decimal") return value.toFixed(1);
  if (format === "multiplier") return `${value.toFixed(1)}×`;
  return formatCount(value);
};

/** Ratio change from the previous period, or null when there is nothing to compare with. */
export const kpiChange = (value: number, previous: number) => (previous ? (value - previous) / previous : null);

export const shortDate = (iso: string) => {
  const [, month, day] = iso.split("-").map(Number);
  return `${day} ${MONTHS[(month ?? 1) - 1]}`;
};

export const formatDuration = (seconds: number) => {
  const minutes = Math.floor(seconds / 60);
  return `${minutes}m ${String(Math.round(seconds % 60)).padStart(2, "0")}s`;
};

export const syncedLabel = (iso: string, now = Date.now()) => {
  const minutes = Math.floor((now - new Date(iso).getTime()) / 60_000);
  if (minutes < 1) return "Synced just now";
  if (minutes < 60) return `Synced ${minutes} min ago`;
  return `Synced ${Math.floor(minutes / 60)} h ago`;
};

export const timeAgo = (iso: string, now = Date.now()) => {
  const minutes = Math.floor((now - new Date(iso).getTime()) / 60_000);
  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes} minute${minutes === 1 ? "" : "s"} ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} hour${hours === 1 ? "" : "s"} ago`;
  const days = Math.floor(hours / 24);
  return `${days} day${days === 1 ? "" : "s"} ago`;
};

/** Search position: top 5 is good, up to 10 is first page, the rest is low. */
export const positionTone = (position: number) => (position <= 5 ? "good" : position <= 10 ? "mid" : "low");

export const roasTone = (roas: number) => (roas >= 4 ? "good" : roas >= 2 ? "mid" : "low");

/** ACTIVE → Active, OUTCOME_SALES → Sales */
export const metaLabel = (value: string) => {
  const text = value.replace(/^OUTCOME_/, "").replace(/_/g, " ").toLowerCase();
  return text.charAt(0).toUpperCase() + text.slice(1);
};

/** Groups a pixel ID in fours, like the design: 1048 2297 3316 5502 */
export const groupDigits = (value: string) => value.replace(/(\d{4})(?=\d)/g, "$1 ");
