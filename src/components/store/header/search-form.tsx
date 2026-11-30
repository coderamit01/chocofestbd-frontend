"use client";

import Form from "next/form";
import { useRef, useState, type KeyboardEvent } from "react";
import { cn } from "cn";
import { Icon } from "@/components/shared/icon";
import {
  SEARCH_ALL_SCOPE,
  SEARCH_LISTENING_PLACEHOLDER,
  SEARCH_PLACEHOLDER,
  STORE_ROUTES,
} from "@/config/store-header";
import { useProductSuggestions } from "@/hooks/use-product-suggestions";
import type { SearchScope } from "@/types/store";
import { Scrim } from "./scrim";
import { SearchScopeSelect } from "./search-scope-select";
import { SearchSuggestions } from "./search-suggestions";
import { useVoiceSearch } from "./use-voice-search";
import { VoiceSearchButton } from "./voice-search-button";

type SearchFormProps = {
  scopes?: SearchScope[];
  popularSearches?: string[];
  withSuggestions?: boolean;
  autoFocus?: boolean;
  inline?: boolean;
  onNavigate?: () => void;
  className?: string;
};

export function SearchForm({
  scopes,
  popularSearches = [],
  withSuggestions = false,
  autoFocus,
  inline = false,
  onNavigate,
  className,
}: SearchFormProps) {
  const [query, setQuery] = useState("");
  const [scope, setScope] = useState(scopes?.[0]?.value ?? SEARCH_ALL_SCOPE.value);
  const [open, setOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const fill = (text: string) => {
    setQuery(text);
    setOpen(true);
    inputRef.current?.focus();
  };
  const voice = useVoiceSearch(fill);

  const showSuggestions = withSuggestions && (open || inline);
  const term = query.trim();
  const category = scope === SEARCH_ALL_SCOPE.value ? undefined : scope;
  const { products, loading } = useProductSuggestions(term, showSuggestions, category);

  const close = () => {
    setOpen(false);
    onNavigate?.();
  };

  const handleVoice = () => {
    if (!voice.listening) setQuery("");
    if (!voice.toggle()) inputRef.current?.focus();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Escape") close();
  };

  return (
    <div className={cn("relative", className)}>
      {showSuggestions && !inline && <Scrim onClick={close} />}
      <Form
        action={STORE_ROUTES.search}
        onSubmit={close}
        className={cn(
          "relative flex h-[50px] items-center rounded-[14px] border-[1.5px] border-store-field-line bg-store-field transition-[border-color,box-shadow,background-color] duration-150 focus-within:border-brand focus-within:bg-white focus-within:shadow-store-field-focus",
          withSuggestions && !inline && "z-[55]",
        )}
      >
        {scopes && (
          <>
            <SearchScopeSelect scopes={scopes} value={scope} onChange={setScope} onOpen={close} />
            {category && <input type="hidden" name="category" value={category} />}
          </>
        )}
        <input
          ref={inputRef}
          type="search"
          name="q"
          aria-label="Search products"
          autoComplete="off"
          autoFocus={autoFocus}
          placeholder={voice.listening ? SEARCH_LISTENING_PLACEHOLDER : SEARCH_PLACEHOLDER}
          value={query}
          onChange={(event) => fill(event.target.value)}
          onFocus={() => setOpen(true)}
          onKeyDown={handleKeyDown}
          className="h-full min-w-0 flex-1 border-0 bg-transparent px-3.5 font-sans text-[14.5px] leading-none text-ink outline-0 focus-visible:shadow-none"
        />
        <VoiceSearchButton listening={voice.listening} onClick={handleVoice} />
        <button
          type="submit"
          aria-label="Search"
          className="mr-1 flex size-[42px] flex-none items-center justify-center rounded-[11px] bg-brand text-white transition-colors duration-150 hover:bg-brand-hover"
        >
          <Icon name="search" size={20} strokeWidth={1.8} />
        </button>
      </Form>
      {showSuggestions && (
        <SearchSuggestions
          query={term}
          products={products}
          loading={loading}
          popularSearches={popularSearches}
          onPickTerm={fill}
          onNavigate={close}
          inline={inline}
        />
      )}
    </div>
  );
}
