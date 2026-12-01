import { apiRequest } from "@/lib/api-client";
import type { AnalyticsRange, AnalyticsReport, AnalyticsSource } from "@/types/analytics";

export const AnalyticsClient = {
  get: <S extends AnalyticsSource>(source: S, range: AnalyticsRange, refresh = false) =>
    apiRequest<AnalyticsReport[S]>(`/analytics/${source}?range=${range}${refresh ? "&refresh=true" : ""}`),
};
