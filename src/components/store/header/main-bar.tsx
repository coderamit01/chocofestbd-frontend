import { Container } from "@/components/store/shared/container";
import { HeaderActions } from "./header-actions";
import { MenuToggle } from "./menu-toggle";
import { MobileSearchPanel } from "./mobile-search-panel";
import { SearchForm } from "./search-form";
import { StoreLogo } from "./store-logo";
import type { SearchScope } from "@/types/store";

export function MainBar({ scopes, popularSearches }: { scopes: SearchScope[]; popularSearches: string[] }) {
  return (
    <div className="border-b border-store-line bg-white">
      <Container className="flex h-[84px] items-center gap-7 max-[900px]:h-16 max-[900px]:gap-1">
        <MenuToggle />
        <StoreLogo />
        <SearchForm
          scopes={scopes}
          popularSearches={popularSearches}
          withSuggestions
          className="max-w-[680px] flex-1 max-[900px]:hidden"
        />
        <HeaderActions />
      </Container>
      <MobileSearchPanel popularSearches={popularSearches} />
    </div>
  );
}
