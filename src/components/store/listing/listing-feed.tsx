"use client";

import { useState } from "react";
import { LISTING_EAGER_IMAGES } from "@/config/store-listing";
import { toProductSnapshot } from "@/lib/store-catalog";
import { ProductGrid } from "@/components/store/ui/product-grid";
import { fetchStoreProducts } from "@/services/store-product.client";
import type { StoreProductQuery } from "@/types/store-catalog";
import type { ListingPageLink, ListingView } from "@/types/store-listing";
import type { ProductSummary } from "@/types/store-product";
import { ListingPagination } from "./listing-pagination";
import { ListingRowCard } from "./listing-row-card";
import { LoadMore } from "./load-more";

type ListingFeedProps = {
  initial: ProductSummary[];
  total: number;
  page: number;
  pages: ListingPageLink[];
  query: StoreProductQuery;
  view: ListingView;
};

const uniqueById = (products: ProductSummary[]) => [...new Map(products.map((product) => [product.id, product])).values()];

export function ListingFeed({ initial, total, page, pages, query, view }: ListingFeedProps) {
  const [products, setProducts] = useState(initial);
  const [lastPage, setLastPage] = useState(page);

  const loadNext = async () => {
    const next = await fetchStoreProducts({ ...query, page: lastPage + 1 });
    setProducts((shown) => uniqueById([...shown, ...next.map(toProductSnapshot)]));
    setLastPage(lastPage + 1);
  };

  return (
    <>
      {view === "list" ? (
        <div className="grid grid-cols-2 gap-4 max-[700px]:grid-cols-1 max-[700px]:gap-2.5">
          {products.map((product, index) => (
            <ListingRowCard key={product.id} product={product} eager={index < LISTING_EAGER_IMAGES} />
          ))}
        </div>
      ) : (
        <ProductGrid products={products} columns={3} eagerCount={LISTING_EAGER_IMAGES} />
      )}
      <LoadMore key={lastPage} shown={products.length} total={total} onLoad={lastPage < pages.length ? loadNext : undefined} />
      {pages.length > 1 && <ListingPagination pages={pages} current={lastPage} />}
    </>
  );
}
