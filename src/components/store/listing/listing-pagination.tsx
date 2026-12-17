import Link from "next/link";
import { cn } from "cn";
import type { ListingPageLink } from "@/types/store-listing";

type ListingPaginationProps = { pages: ListingPageLink[]; current: number };

const NEIGHBOURS = 2;

export function ListingPagination({ pages, current }: ListingPaginationProps) {
  const visible = pages.filter(
    ({ page }) => page === 1 || page === pages.length || Math.abs(page - current) <= NEIGHBOURS,
  );

  return (
    <nav aria-label="Product pages" className="pt-2">
      <ol className="m-0 flex list-none flex-wrap items-center justify-center gap-1.5 p-0 font-sans text-[13px]">
        {visible.map(({ page, href }, index) => (
          <li key={page} className="flex items-center gap-1.5">
            {index > 0 && page - visible[index - 1].page > 1 && <span aria-hidden="true">…</span>}
            <Link
              href={href}
              prefetch={false}
              aria-label={`Page ${page}`}
              aria-current={page === current ? "page" : undefined}
              className={cn(
                "flex size-9 items-center justify-center rounded-[10px] border border-[#ece5df] bg-white font-semibold text-ink no-underline hover:border-brand hover:text-brand-text",
                page === current && "border-brand text-brand-text",
              )}
            >
              {page}
            </Link>
          </li>
        ))}
      </ol>
    </nav>
  );
}
