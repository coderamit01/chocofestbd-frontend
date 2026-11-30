import Link from "next/link";
import { cn } from "cn";
import { Icon } from "@/components/shared/icon";
import { STORE_ROUTES } from "@/config/store-header";
import { productHref } from "@/lib/store-product";
import { formatTaka } from "@/lib/utils";
import type { ProductListItem } from "@/types/store-product";
import { ProductThumb } from "./product-thumb";
import { SectionLabel } from "./section-label";

type SearchSuggestionsProps = {
  query: string;
  products: ProductListItem[];
  loading: boolean;
  popularSearches: string[];
  onPickTerm: (term: string) => void;
  onNavigate: () => void;
  inline?: boolean;
};

function PopularSearches({ popularSearches, onPickTerm }: Pick<SearchSuggestionsProps, "popularSearches" | "onPickTerm">) {
  if (!popularSearches.length) return null;

  return (
    <div className="flex flex-col gap-1.5">
      <SectionLabel>Popular right now</SectionLabel>
      <div className="flex flex-wrap gap-2">
        {popularSearches.map((term) => (
          <button
            key={term}
            type="button"
            onClick={() => onPickTerm(term)}
            className="inline-flex h-[34px] items-center gap-1.5 rounded-full border border-line bg-white px-3.5 font-sans text-[13px] leading-none font-medium text-store-text hover:border-store-chip-hover hover:bg-brand-50 hover:text-brand-text"
          >
            <Icon name="trend" size={13} strokeWidth={1.8} />
            {term}
          </button>
        ))}
      </div>
    </div>
  );
}

function ProductSuggestion({ product, onNavigate }: { product: ProductListItem; onNavigate: () => void }) {
  const subtitle = product.brand?.name ?? product.category?.name;

  return (
    <Link
      href={productHref(product)}
      onClick={onNavigate}
      className="flex items-center gap-3 rounded-[12px] p-2 text-ink hover:bg-brand-50 hover:text-ink"
    >
      <ProductThumb src={product.image} alt={product.name} />
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="line-clamp-2 text-sm font-medium text-ink">{product.name}</span>
        {subtitle && <span className="text-xs text-ink-3">{subtitle}</span>}
      </span>
      <span className="flex flex-col items-end gap-0.5">
        <b className="font-heading text-[15px] leading-none font-bold text-ink">{formatTaka(product.price)}</b>
        {product.oldPrice && <s className="text-xs leading-normal text-ink-3">{formatTaka(product.oldPrice)}</s>}
      </span>
    </Link>
  );
}

function ProductList({ products, onNavigate }: Pick<SearchSuggestionsProps, "products" | "onNavigate">) {
  return products.map((product) => <ProductSuggestion key={product.id} product={product} onNavigate={onNavigate} />);
}

function ProductResults({ query, products, loading, onNavigate }: Omit<SearchSuggestionsProps, "onPickTerm" | "popularSearches">) {
  return (
    <div className="flex flex-col gap-1.5">
      <SectionLabel>Products</SectionLabel>
      <ProductList products={products} onNavigate={onNavigate} />
      {loading && products.length === 0 && <p className="m-0 px-1 py-2 text-[12.5px] text-ink-3">Searching…</p>}
      {!loading && products.length === 0 && (
        <p className="m-0 px-1 py-2 text-[12.5px] text-ink-3">
          No products match “{query}”. Try a brand like <b className="font-bold">Ferrero</b>.
        </p>
      )}
      <Link
        href={{ pathname: STORE_ROUTES.search, query: { q: query } }}
        onClick={onNavigate}
        className="mt-1.5 flex items-center gap-2 rounded-[12px] bg-surface-2 p-3 text-[13.5px] font-medium text-brand-text hover:text-brand-text"
      >
        <Icon name="search" size={15} strokeWidth={1.8} />
        See all results for “{query}”
      </Link>
    </div>
  );
}

export function SearchSuggestions({ query, products, loading, popularSearches, onPickTerm, onNavigate, inline }: SearchSuggestionsProps) {
  return (
    <div
      className={cn(
        inline
          ? "pt-4"
          : "absolute top-[calc(100%+8px)] right-0 left-0 z-[55] animate-drop rounded-xl bg-white p-3.5 shadow-store-pop",
      )}
    >
      {query ? (
        <ProductResults query={query} products={products} loading={loading} onNavigate={onNavigate} />
      ) : (
        <div className="flex flex-col gap-3.5">
          <PopularSearches popularSearches={popularSearches} onPickTerm={onPickTerm} />
          {products.length > 0 && (
            <div className="flex flex-col gap-1.5">
              <SectionLabel>Popular products</SectionLabel>
              <ProductList products={products} onNavigate={onNavigate} />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
