import type { ListingResult } from "@/types/store-listing";
import { toProductSnapshot } from "@/lib/store-catalog";
import { ListingEmpty } from "./listing-empty";
import { ListingFeed } from "./listing-feed";

type ListingResultsProps = Pick<ListingResult, "products" | "total" | "page" | "pages" | "productQuery" | "view"> & {
  clearHref: string;
};

export function ListingResults({ products, total, page, pages, productQuery, view, clearHref }: ListingResultsProps) {
  if (!products.length) return <ListingEmpty clearHref={clearHref} />;

  return (
    <ListingFeed
      key={JSON.stringify([productQuery, page])}
      initial={products.map(toProductSnapshot)}
      total={total}
      page={page}
      pages={pages}
      query={productQuery}
      view={view}
    />
  );
}
