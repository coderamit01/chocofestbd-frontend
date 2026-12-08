import type { Metadata } from "next";
import { Suspense } from "react";
import { PagesManager } from "@/components/admin/pages/pages-manager";
import { PagesSkeleton } from "@/components/admin/pages/pages-skeleton";
import { AccessDenied } from "@/components/shared/access-denied";
import { LoadError } from "@/components/shared/load-error";
import { PAGE_DELETE_ROLES, PAGE_ROLES } from "@/config/pages";
import { ApiError } from "@/lib/api-client";
import { getCurrentUser } from "@/lib/current-user";
import { PageService } from "@/services/page.service";

export const metadata: Metadata = {
  title: "Pages | Chocofest BD",
};

async function loadPages() {
  try {
    return { pages: await PageService.getAllPages(), error: null };
  } catch (error) {
    return {
      pages: [],
      error: error instanceof ApiError ? error.message : "Something went wrong while loading pages. Please refresh the page.",
    };
  }
}

async function PagesSection() {
  const currentUser = await getCurrentUser();

  if (!currentUser?.role || !PAGE_ROLES.includes(currentUser.role)) {
    return <AccessDenied message="Pages are only for the content team." />;
  }

  const { pages, error } = await loadPages();

  if (error) return <LoadError title="Couldn’t load pages" message={error} />;

  return <PagesManager pages={pages} canDelete={PAGE_DELETE_ROLES.includes(currentUser.role)} />;
}

export default function PagesPage() {
  return (
    <Suspense fallback={<PagesSkeleton />}>
      <PagesSection />
    </Suspense>
  );
}
