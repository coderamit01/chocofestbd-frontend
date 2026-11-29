import { Suspense } from "react";
import { Container } from "@/components/store/shared/container";
import { MAIN_NAV_LINKS } from "@/config/store-header";
import type { StoreCategory } from "@/types/store";
import { ActiveNavLinks } from "./active-nav-links";
import { CategoryMegaMenu } from "./category-mega-menu";
import { NavLinks } from "./nav-links";

export function MainNav({ categories }: { categories: StoreCategory[] }) {
  return (
    <nav
      aria-label="Shop"
      className="border-b border-store-line bg-white shadow-store-nav max-[900px]:hidden"
    >
      <Container className="relative flex h-14 items-center gap-6">
        <CategoryMegaMenu categories={categories} />
        <Suspense fallback={<NavLinks links={MAIN_NAV_LINKS} pathname={null} />}>
          <ActiveNavLinks links={MAIN_NAV_LINKS} />
        </Suspense>
      </Container>
    </nav>
  );
}
