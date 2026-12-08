import type { Metadata } from "next";
import { Suspense } from "react";
import { PageEditorPage } from "@/components/admin/pages/page-editor-page";
import { PageEditorSkeleton } from "@/components/admin/pages/page-editor-skeleton";

export const metadata: Metadata = {
  title: "Edit page | Chocofest BD",
};

async function EditPageContent({ params }: { params: Promise<{ pageId: string }> }) {
  const { pageId } = await params;
  return <PageEditorPage pageId={pageId} />;
}

export default function EditPagePage(props: { params: Promise<{ pageId: string }> }) {
  return (
    <Suspense fallback={<PageEditorSkeleton />}>
      <EditPageContent {...props} />
    </Suspense>
  );
}
