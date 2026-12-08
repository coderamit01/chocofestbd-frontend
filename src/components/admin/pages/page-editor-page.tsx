import { notFound } from "next/navigation";
import { AccessDenied } from "@/components/shared/access-denied";
import { LoadError } from "@/components/shared/load-error";
import { PAGE_DELETE_ROLES, PAGE_ROLES } from "@/config/pages";
import { ApiError } from "@/lib/api-client";
import { getCurrentUser } from "@/lib/current-user";
import { dhakaDateTime } from "@/lib/dhaka-time";
import { PageService } from "@/services/page.service";
import type { Page } from "@/types/page";
import { PageEditor } from "./page-editor";

async function loadPage(pageId: string): Promise<{ page: Page | null; error: string | null; missing?: boolean }> {
  try {
    const { data } = await PageService.getPage(pageId);
    return data ? { page: data, error: null } : { page: null, error: null, missing: true };
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return { page: null, error: null, missing: true };
    return { page: null, error: error instanceof ApiError ? error.message : "Please refresh the page." };
  }
}

export async function PageEditorPage({ pageId }: { pageId: string | null }) {
  const currentUser = await getCurrentUser();

  if (!currentUser?.role || !PAGE_ROLES.includes(currentUser.role)) {
    return <AccessDenied message="Pages are only for the content team." />;
  }

  const canDelete = PAGE_DELETE_ROLES.includes(currentUser.role);

  if (!pageId) return <PageEditor key="new" page={null} canDelete={canDelete} savedLabel={null} />;

  const { page, error, missing } = await loadPage(pageId);

  if (missing) notFound();
  if (error || !page) return <LoadError title="Couldn’t load the page" message={error ?? "Please refresh the page."} />;

  return <PageEditor key={page.updatedAt} page={page} canDelete={canDelete} savedLabel={`Last saved ${dhakaDateTime(page.updatedAt)}`} />;
}
