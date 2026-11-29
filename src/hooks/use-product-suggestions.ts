"use client";

import { useEffect, useState } from "react";
import { SEARCH_SUGGESTION_DELAY, SEARCH_SUGGESTION_LIMIT } from "@/config/store-header";
import { fetchStoreProducts } from "@/services/store-product.client";
import type { StoreProductQuery } from "@/types/store-catalog";
import type { ProductListItem } from "@/types/store-product";

type Suggestions = { key: string; products: ProductListItem[] };

const suggestionQuery = (term: string, category?: string): StoreProductQuery =>
  term
    ? { searchTerm: term, category, limit: SEARCH_SUGGESTION_LIMIT }
    : { sortBy: "popular", category, limit: SEARCH_SUGGESTION_LIMIT };

export function useProductSuggestions(term: string, enabled: boolean, category?: string) {
  const [result, setResult] = useState<Suggestions>({ key: "", products: [] });
  const key = `${category ?? ""}|${term}`;

  useEffect(() => {
    if (!enabled) return;

    const controller = new AbortController();
    const timer = setTimeout(
      () =>
        fetchStoreProducts(suggestionQuery(term, category), controller.signal)
          .then((products) => setResult({ key, products }))
          .catch(() => {
            if (!controller.signal.aborted) setResult({ key, products: [] });
          }),
      term ? SEARCH_SUGGESTION_DELAY : 0,
    );

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [enabled, term, category, key]);

  return { products: result.products, loading: enabled && result.key !== key };
}
