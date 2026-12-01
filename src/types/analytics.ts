export type AnalyticsSource = "web" | "search" | "meta";
export type AnalyticsRange = 7 | 28 | 90;

export type AnalyticsKpi = { key: string; value: number; previous: number };
export type AnalyticsDailyPoint = { date: string; value: number; previous: number };
export type AnalyticsShare = { name: string; value: number };

type AnalyticsBase = { syncedAt: string; kpis: AnalyticsKpi[] };

export type WebAnalytics = AnalyticsBase & {
  daily: AnalyticsDailyPoint[];
  realtime: { active: number; minutes: number[]; pages: { title: string; users: number }[] };
  sources: AnalyticsShare[];
  devices: AnalyticsShare[];
  cities: AnalyticsShare[];
  pages: { path: string; title: string; views: number; users: number; avgTimeSeconds: number; bounceRate: number }[];
};

export type SearchAnalytics = AnalyticsBase & {
  daily: AnalyticsDailyPoint[];
  dataUntil: string;
  queries: { query: string; clicks: number; impressions: number; ctr: number; position: number }[];
  pages: { path: string; clicks: number; impressions: number; position: number }[];
};

export type MetaAnalytics = AnalyticsBase & {
  currency: string;
  adAccountId: string;
  funnel: { event: string; count: number }[];
  pixel: { id: string; active: boolean; lastFiredAt: string | null; conversionsApi: boolean } | null;
  campaigns: {
    name: string;
    objective: string;
    status: string;
    spend: number;
    reach: number;
    purchases: number;
    costPerPurchase: number;
    roas: number;
  }[];
};

export type AnalyticsReport = { web: WebAnalytics; search: SearchAnalytics; meta: MetaAnalytics };
