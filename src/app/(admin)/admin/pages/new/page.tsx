import type { Metadata } from "next";
import { Suspense } from "react";
import { PageEditorPage } from "@/components/admin/pages/page-editor-page";
import { PageEditorSkeleton } from "@/components/admin/pages/page-editor-skeleton";

export const metadata: Metadata = {
  title: "New page | Chocofest BD",
};

export default function NewPagePage() {
  return (
    <Suspense fallback={<PageEditorSkeleton />}>
      <PageEditorPage pageId={null} />
    </Suspense>
  );
}
