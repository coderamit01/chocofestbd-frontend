import Link from "next/link";
import { LISTING_RELATED_LIMIT, LISTING_RELATED_TITLE } from "@/config/store-listing";
import type { ListingLink } from "@/types/store-listing";

export function ListingRelated({ links }: { links: ListingLink[] }) {
  if (!links.length) return null;

  return (
    <nav aria-labelledby="related-title" className="pt-10 max-[900px]:pt-7">
      <h2 id="related-title" className="m-0 mb-3.5 font-heading text-[21px] leading-[1.2] font-bold text-ink max-[900px]:text-[18px]">
        {LISTING_RELATED_TITLE}
      </h2>
      <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
        {links.slice(0, LISTING_RELATED_LIMIT).map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              prefetch={false}
              className="inline-flex h-10 items-center rounded-full border border-[#ece5df] bg-white px-4 font-sans text-[13.5px] font-medium text-ink no-underline hover:border-brand hover:text-brand-text"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
