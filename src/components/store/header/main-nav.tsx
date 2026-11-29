import { Suspense } from "react";
import { Container } from "@/components/store/shared/container";
import type { StoreCategory, StoreNavLink } from "@/types/store";
import { ActiveNavLinks } from "./active-nav-links";
import { CategoryMegaMenu } from "./category-mega-menu";
import { NavLinks } from "./nav-links";

export function MainNav({ categories, links }: { categories: StoreCategory[]; links: StoreNavLink[] }) {
  return (
    <nav
      aria-label="Shop"
      className="border-b border-store-line bg-white shadow-store-nav max-[900px]:hidden"
    >
      <Container className="relative flex h-14 items-center gap-6">
        <CategoryMegaMenu categories={categories} />
        <Suspense fallback={<NavLinks links={links} pathname={null} />}>
          <ActiveNavLinks links={links} />
        </Suspense>
      </Container>
    </nav>
  );
}
