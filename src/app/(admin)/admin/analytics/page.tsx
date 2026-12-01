import type { Metadata } from "next";
import { Suspense } from "react";
import { AnalyticsSkeleton } from "@/components/admin/analytics/analytics-skeleton";
import { AnalyticsView } from "@/components/admin/analytics/analytics-view";
import { AccessDenied } from "@/components/shared/access-denied";
import { ANALYTICS_ROLES } from "@/config/analytics";
import { getCurrentUser } from "@/lib/current-user";
import type { AnalyticsSource } from "@/types/analytics";

export const metadata: Metadata = {
  title: "Analytics | Chocofest BD",
};

type AnalyticsPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

const parseTab = (value: string | string[] | undefined): AnalyticsSource =>
  value === "search" || value === "meta" ? value : "web";

async function AnalyticsSection({ searchParams }: AnalyticsPageProps) {
  const [currentUser, params] = await Promise.all([getCurrentUser(), searchParams]);

  if (!currentUser?.role || !ANALYTICS_ROLES.includes(currentUser.role)) {
    return <AccessDenied message="Analytics is only for Super Admins and Admins." />;
  }

  return <AnalyticsView initialTab={parseTab(params.tab)} />;
}

export default function AnalyticsPage({ searchParams }: AnalyticsPageProps) {
  return (
    <Suspense fallback={<AnalyticsSkeleton />}>
      <AnalyticsSection searchParams={searchParams} />
    </Suspense>
  );
}
