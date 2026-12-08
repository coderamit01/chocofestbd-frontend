"use client";

import { useState, useTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import { toast } from "sonner";
import { deletePageAction, setPagePublishedAction } from "@/actions/page.actions";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { EmptyState } from "@/components/shared/empty-state";
import { Icon } from "@/components/shared/icon";
import { SearchInput } from "@/components/shared/search-input";
import { ToggleSwitch } from "@/components/shared/toggle-switch";
import { buttonVariants } from "@/components/ui/button";
import { NEW_PAGE_PATH, pageEditPath, storePagePath } from "@/config/pages";
import { STORE_SITE_URL } from "@/config/site";
import { hasBengali } from "@/lib/bengali";
import { dhakaDayMonth } from "@/lib/dhaka-time";
import { tableStyles } from "@/lib/table-styles";
import { cn } from "@/lib/utils";
import type { PageSummary } from "@/types/page";

const squareButton = buttonVariants({ variant: "square", size: "icon-md" });

type PagesManagerProps = {
  pages: PageSummary[];
  canDelete: boolean;
};

export function PagesManager({ pages, canDelete }: PagesManagerProps) {
  const [search, setSearch] = useState("");
  const [toDelete, setToDelete] = useState<PageSummary | null>(null);
  const [isSaving, startSaving] = useTransition();
  const [isDeleting, startDeleting] = useTransition();

  const term = search.trim().toLowerCase();
  const rows = pages.filter((page) => !term || `${page.title} ${page.slug}`.toLowerCase().includes(term));

  const togglePublished = (page: PageSummary, isPublished: boolean) =>
    startSaving(async () => {
      const result = await setPagePublishedAction(page.id, isPublished);
      if (!result.success) toast.error("Couldn’t update page", { description: result.message });
      else toast.success(isPublished ? "Page published" : "Page hidden", { description: page.title });
    });

  const confirmDelete = () => {
    if (!toDelete) return;
    const page = toDelete;
    startDeleting(async () => {
      const result = await deletePageAction(page.id);
      if (!result.success) {
        toast.error("Couldn’t delete page", { description: result.message });
        return;
      }
      toast.success("Page deleted", { description: page.title });
      setToDelete(null);
    });
  };

  return (
    <section className="flex flex-col gap-5 rounded-xl bg-card px-6 py-5.5 max-[900px]:p-4.5">
      <div className="flex flex-wrap items-center gap-3">
        <SearchInput label="Search pages" wrapperClassName="flex-[0_1_300px]" value={search} onChange={(event) => setSearch(event.target.value)} />
        <span className="flex-1" />
        <span className="text-[12.5px] text-ink-3">{pages.length} pages</span>
        <Link href={NEW_PAGE_PATH} className={buttonVariants()}>
          <Icon name="plus" size={18} strokeWidth={1.8} />
          New page
        </Link>
      </div>

      {rows.length === 0 ? (
        pages.length ? (
          <EmptyState title="No pages match" description="Try another search." />
        ) : (
          <EmptyState title="No pages yet" description="Create a page for anything customers should be able to read." />
        )
      ) : (
        <div className={cn(tableStyles.wrapper, isSaving && "opacity-80")}>
          <table className={tableStyles.table}>
            <thead>
              <tr>
                <th className={tableStyles.head}>Title</th>
                <th className={tableStyles.head}>Address</th>
                <th className={tableStyles.head}>Updated</th>
                <th className={tableStyles.head}>Published</th>
                <th className={cn(tableStyles.head, "text-right")}>Actions</th>
              </tr>
            </thead>
            <tbody className={tableStyles.body}>
              {rows.map((page) => {
                const path = storePagePath(page);
                return (
                  <tr key={page.id} className={tableStyles.row}>
                    <td className={tableStyles.cell} data-label="Title">
                      <span className="flex flex-wrap items-center gap-2.5">
                        <span className="relative h-9 w-14 flex-none overflow-hidden rounded-sm bg-surface-2">
                          {page.thumbnail ? (
                            <Image src={page.thumbnail} alt="" fill sizes="56px" className="object-cover" />
                          ) : (
                            <Icon name="image" size={16} strokeWidth={1.8} className="absolute inset-0 m-auto text-ink-4" />
                          )}
                        </span>
                        <Link href={pageEditPath(page.id)} className={cn("font-medium text-ink hover:text-brand", hasBengali(page.title) && "font-bengali")}>
                          {page.title}
                        </Link>                      </span>
                    </td>
                    <td className={cn(tableStyles.cell, "font-mono text-[13px] text-ink-2")} data-label="Address">
                      {path}
                    </td>
                    <td className={cn(tableStyles.cell, "text-ink-2 tabular-nums")} data-label="Updated">
                      {dhakaDayMonth(page.updatedAt)}
                    </td>
                    <td className={tableStyles.cell} data-label="Published">
                      <ToggleSwitch
                        ariaLabel={`Publish ${page.title}`}
                        checked={page.isPublished}
                        disabled={isSaving}
                        onChange={(isPublished) => togglePublished(page, isPublished)}
                      />
                    </td>
                    <td className={tableStyles.bareCell}>
                      <div className="flex justify-end gap-1.5">
                        {page.isPublished && (
                          <a href={`${STORE_SITE_URL}${path}`} target="_blank" rel="noreferrer" aria-label={`View ${page.title} on site`} className={squareButton}>
                            <Icon name="eye" size={17} strokeWidth={1.8} className="size-[17px]" />
                          </a>
                        )}
                        <Link href={pageEditPath(page.id)} aria-label={`Edit ${page.title}`} className={squareButton}>
                          <Icon name="edit" size={17} strokeWidth={1.8} className="size-[17px]" />
                        </Link>
                        {canDelete && (
                          <button type="button" aria-label={`Delete ${page.title}`} onClick={() => setToDelete(page)} className={squareButton}>
                            <Icon name="trash" size={17} strokeWidth={1.8} className="size-[17px]" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      <ConfirmDialog
        open={!!toDelete}
        onOpenChange={(open) => !open && setToDelete(null)}
        title={`Delete “${toDelete?.title ?? ""}”?`}
        description="The page disappears from the website immediately. Menu links to it will stop working. This can’t be undone."
        confirmLabel="Delete page"
        variant="destructive"
        isPending={isDeleting}
        onConfirm={confirmDelete}
      />
    </section>
  );
}
